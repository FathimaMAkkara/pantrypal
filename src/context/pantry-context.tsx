"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
export type FoodItem = { id:string; name:string; category:string; quantity:number; unit:string; expires:string; emoji:string };
type PantryContextType = { items:FoodItem[]; addItem:(item:Omit<FoodItem,"id">)=>void; removeItem:(id:string)=>void; updateQuantity:(id:string,quantity:number)=>void; loaded:boolean };
const PantryContext=createContext<PantryContextType|undefined>(undefined);
const initial:FoodItem[]=[
 {id:"1",name:"Avocados",category:"Produce",quantity:3,unit:"pcs",expires:future(0),emoji:"🥑"},
 {id:"2",name:"Baby spinach",category:"Produce",quantity:1,unit:"bag",expires:future(1),emoji:"🥬"},
 {id:"3",name:"Cherry tomatoes",category:"Produce",quantity:1,unit:"box",expires:future(2),emoji:"🍅"},
 {id:"4",name:"Greek yogurt",category:"Dairy",quantity:2,unit:"cups",expires:future(3),emoji:"🥛"},
 {id:"5",name:"Sourdough bread",category:"Bakery",quantity:1,unit:"loaf",expires:future(4),emoji:"🍞"},
 {id:"6",name:"Brown eggs",category:"Dairy",quantity:6,unit:"pcs",expires:future(6),emoji:"🥚"}
];
function localDateString(date:Date){return new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function future(days:number){const d=new Date();d.setDate(d.getDate()+days);return localDateString(d)}
export function PantryProvider({children}:{children:React.ReactNode}){const [items,setItems]=useState<FoodItem[]>(initial);const [loaded,setLoaded]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem("pantrypal-items");if(saved)setItems(JSON.parse(saved))}catch{}setLoaded(true)},[]);
 useEffect(()=>{if(loaded)localStorage.setItem("pantrypal-items",JSON.stringify(items))},[items,loaded]);
 const value=useMemo(()=>({items,loaded,addItem:(item:Omit<FoodItem,"id">)=>setItems(a=>[{...item,id:crypto.randomUUID()},...a]),removeItem:(id:string)=>setItems(a=>a.filter(i=>i.id!==id)),updateQuantity:(id:string,quantity:number)=>setItems(a=>a.map(i=>i.id===id?{...i,quantity}:i))}),[items,loaded]);
 return <PantryContext.Provider value={value}>{children}</PantryContext.Provider>;
}
export function usePantry(){const value=useContext(PantryContext);if(!value)throw new Error("usePantry must be used inside PantryProvider");return value}
