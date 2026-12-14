import { useLayoutEffect, useRef } from "react";
import type { Project } from "@/constants/projectInfo";
import { FiX } from "react-icons/fi";
import { RxExternalLink } from "react-icons/rx";
import { FaCode } from "react-icons/fa6";
import Image from "next/image";

export default function ProjectDetails({ project, onClose }: {
    project: Project;
    onClose: () => void;
}) {
    const { heading, description, href, video, image, tags, code } = project;
    const dialogRef = useRef<HTMLDialogElement>(null);

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        dialog.showModal();
        // Close before React removes the dialog so focus returns to the trigger.
        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="project-heading"
            className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[calc(100dvh-2rem)] bg-transparent text-inherit backdrop:bg-transparent backdrop:backdrop-blur-xs"
            onCancel={onClose}
            onClick={onClose}
        >
            <div
                className="animate-enter-blur-in relative bg-background shadow-sm dark:text-white border-2 border-slate-300"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    aria-label="Close project details"
                    onClick={onClose}
                    className="absolute top-2 right-2 rounded-full border border-border bg-card p-2 text-foreground"
                >
                    <FiX aria-hidden="true" />
                </button>
                <div className="aspect-video w-full p-4">
                    {video ? (
                        <video
                            className="h-full w-full object-cover"
                            src={video}
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                    ) : (
                        <Image src={image} alt={heading} width={1080} height={608} className="h-full w-full object-cover" />
                    )}
                </div>
                <div className="pb-5 px-6">
                    <div className="flex items-center justify-between">
                        <h2 id="project-heading" className="mb-2 text-2xl font-bold">{heading}</h2>
                        <div className="flex gap-4 dark:text-indigo-200 text-gray-500">
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${heading} live site`}
                                className="hover:-translate-y-1 transition-all duration-500"
                            >
                                <RxExternalLink className="w-6 h-6" />
                            </a>
                            {code && (
                                <a
                                    href={code}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View ${heading} source code`}
                                    className="hover:-translate-y-1 transition-all duration-500"
                                >
                                    <FaCode className="w-6 h-6" />
                                </a>
                            )}
                        </div>
                    </div>
                    <p className="mb-3 text-sm text-gray-700 dark:text-gray-300">
                        {description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4 dark:text-indigo-200 text-gray-500">
                        {tags.map((tag) => (
                            <p key={tag} className="text-sm hover:-translate-y-1 transition-all duration-500">
                                {tag}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </dialog>
    );
}
