// Game.jsx
import React, { useEffect, useState, useRef } from "react";
import { socket } from "../lib/socket";
import { useAuthStore } from "../store/authStore";
import kaboom from "kaboom";
import reactSVG from "../assets/react.svg"
import viteSVG from "../assets/vite.svg"
import attackSVG from "../assets/attack.svg"
const Canvas = () => {
  const canvasRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const { authUser, setActiveUsers, activeUsers } = useAuthStore()

  useEffect(() => {
    // Prevent kaboom from initializing more than once
    if (!canvasRef.current) return;


    // Initialize Kaboom with the existing canvas
    const attackSpeed = 200

    const { add, pos, rect, color, sprite, rotate, anchor,
      loadSprite,
      onUpdate, mousePos, width, height, destroy, area, move, onCollide, scale } = kaboom({
        global: false,
        canvas: canvasRef.current,
        // width: window.innerWidth / 2,
        // height: window.innerHeight / 2,
        scale: 2,
        clearColor: [22, 22, 22, 1],
      });

    // Sample game logic

    loadSprite("react", reactSVG)
    loadSprite("vite", viteSVG)
    loadSprite("attack", attackSVG)


    add([
      rect(window.innerWidth / 2, window.innerHeight / 2),
      pos(0, 0),
      color(0, 0, 255),
    ]);

    const react = add([
      sprite("react"),
      pos(120, 80),
      rotate(0),
      area(),
      anchor("center"),
      "react"
    ]);

    if (activeUsers.length !== 0) {
      activeUsers.map((item) => {

        // generate a random point on screen
        // width() and height() gives the game dimension
        const x = rand(0, width())
        const y = rand(0, height())

        add([
          sprite(`${item.name}`),
          pos(x, y),
        ])

      })
    }

    const vite = add([
      sprite("vite"),
      pos(620, 240),
      rotate(0),
      area(),
      anchor("center"),
      "vite"
    ]);

    onUpdate(() => {
      const mouse = mousePos();
      setPosition({ x: mouse.x, y: mouse.y });
      socket.emit("mouse", { x: mouse.x, y: mouse.y, userId: authUser.userId, name: authUser.name })
      socket.on("mouse", (data) => {

        setActiveUsers(data)

      })

      react.pos.y = mouse.y; // set sprite position to mouse position
      vite.pos.y = mouse.y + 50;
      if (activeUsers.length !== 0) {
        activeUsers.map((user) => {

        })
      }
    });

    setInterval(() => {
      const attackItem = add([
        sprite("attack"),
        pos(react.pos.x, react.pos.y),
        rotate(0),
        scale(0.1), // smaller size
        anchor("center"),
        area(),
        "attack"
      ]);

      attackItem.onUpdate(() => {
        attackItem.move(attackSpeed, 0);
        if (attackItem.pos.x > width()) {
          destroy(attackItem);
        }
      });
    }, 3000);

    onCollide("attack", "vite", (a, b) => {
      destroy(b); // remove vite
      // destroy(a); // remove attack
    });

  }, []);

  return (
    <>
      <div className="flex-1">
        <canvas ref={canvasRef} />
      </div>
    </>
  )
};

export default Canvas;
