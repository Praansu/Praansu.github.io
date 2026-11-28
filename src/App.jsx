import { useEffect, useRef, useState, Suspense, lazy, Component } from "react"
import { motion } from "motion/react"
import { useScroll, useSpring } from "framer-motion"
import { SmoothScroll } from "./components/ui/smooth-scroll"
import { Toaster, toast } from "sonner"
import { Drawer } from "vaul"

export default function App() {
  return (
    <div>
      <h1>Praansu Karmacharya</h1>
      <p>AI Engineer · Robotics · Vision</p>
      <p>Kathmandu, Nepal</p>
    </div>
  )
}