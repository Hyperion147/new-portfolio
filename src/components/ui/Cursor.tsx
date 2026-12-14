"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const backdrop = backdropRef.current;
        if (!cursor || !backdrop || "ontouchstart" in window) return;

        const mobile = window.matchMedia("(max-width: 768px), (hover: none)");
        let hovered: Element | null = null;

        function move(event: MouseEvent) {
            if (!cursor || !backdrop) return;
            const { clientX: x, clientY: y } = event;
            const target = event.target instanceof Element
                ? event.target.closest("a, button, [data-cursor-hover]")
                : null;
            cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

            if (target !== hovered) {
                hovered = target;
                cursor.style.opacity = target ? "0" : "1";
                if (target) {
                    const rect = target.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;
                    backdrop.style.transitionDuration = "300ms";
                    backdrop.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
                    backdrop.style.width = `${rect.width + 10}px`;
                    backdrop.style.height = `${rect.height + 4}px`;
                    backdrop.style.borderRadius = "8px";
                    backdrop.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                } else {
                    backdrop.style.transitionDuration = "500ms";
                    backdrop.style.width = "16px";
                    backdrop.style.height = "16px";
                    backdrop.style.borderRadius = "100%";
                    backdrop.style.backgroundColor = "rgba(0, 0, 0, 0.1)";
                }
            }

            if (!hovered) {
                backdrop.style.transitionDuration = "150ms";
                backdrop.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
            }
        }

        function reset() {
            window.removeEventListener("mousemove", move);
            if (!cursor || !backdrop) return;
            cursor.style.opacity = "0";
            cursor.style.transform = "";
            backdrop.style.opacity = "0";
            backdrop.style.transform = "";
            backdrop.style.width = "";
            backdrop.style.height = "";
            backdrop.style.borderRadius = "";
            backdrop.style.backgroundColor = "";
            hovered = null;
        }

        function update() {
            reset();
            if (mobile.matches || !cursor || !backdrop) return;
            cursor.style.opacity = "1";
            backdrop.style.opacity = "1";
            window.addEventListener("mousemove", move, { passive: true });
        }

        update();
        mobile.addEventListener("change", update);
        return () => {
            mobile.removeEventListener("change", update);
            reset();
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                aria-hidden="true"
                className="fixed top-0 left-0 pointer-events-none size-2 rounded-full bg-white mix-blend-difference z-9998 opacity-0 transition-opacity duration-300"
            />
            <div
                ref={backdropRef}
                aria-hidden="true"
                className="fixed top-0 left-0 pointer-events-none size-4 rounded-full border border-slate-400 bg-white/5 z-9997 opacity-0 transition-[transform,width,height,border-radius,background-color,opacity] duration-150 ease-out will-change-[width,height,transform]"
            />
        </>
    );
}
