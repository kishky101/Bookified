'use client';

import React from 'react'
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {Show, SignInButton, SignUpButton, UserButton, useUser} from "@clerk/nextjs";
import {cn} from "@/lib/utils";

const navItems = [{label: "Library", href: "/"}, {label: "Add New", href: "/book/new"}];

const Navbar = () => {
    const pathName = usePathname()
    const {user} = useUser()
    return (
        <header className={"w-full fixed z-50 bg-(`--bg-primary`)"}>

            <div className={"wrapper navbar-height py-4 flex justify-between items-center"}>
              <Link href="/" className={"flex gap-0.5 items-center"}>
                  <Image src={"/assets/logo.png"} alt={"Bookified"} width={42} height={26} />
                  <span className={"logo-text"}>Bookified</span>
              </Link>


                <nav className={"w-fit flex gap-7.5 items-center"}>
                    {navItems.map(({label, href}) => {
                        const isActive = href === pathName || (href !== '/' && pathName.startsWith(href));
                        return (
                            <Link href={href} key={label} className={cn('nav-link-base', isActive? 'nav-link-active' : 'text-black hover:opacity-70')}>

                                {label}
                            </Link>
                        )
                    })}
                    <div className={"flex gap-7.5 items-center"}>
                        <Show when="signed-out">
                            <SignInButton mode="modal">
                                <button className="text-sm font-medium hover:opacity-70">Sign in</button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <button className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">Sign up</button>
                            </SignUpButton>
                        </Show>
                        <Show when="signed-in">
                            <div className={"nav-user-link"}>
                                <UserButton />
                                {user?.firstName && (
                                    <Link href="/subscriptions" className={"nav-user-name"}>
                                        {user.firstName}
                                    </Link>
                                )}
                            </div>
                        </Show>
                    </div>
                </nav>
            </div>
        </header>
    )
}
export default Navbar
