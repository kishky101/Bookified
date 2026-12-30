'use client';

import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {Show, SignInButton, UserButton, useUser} from "@clerk/nextjs";
import {cn} from "@/lib/utils";

const navItems = [{label: "Library", href: "/"}, {label: "Add New", href: "/book/new"}];

const Navbar = () => {
    const pathName = usePathname()
    const {user} = useUser()
    return (
        <header className="library-header">
            <div className="library-shell library-navbar">
              <Link href="/" className="library-brand">
                  <Image src="/assets/logo.png" alt="" width={34} height={23} />
                  <span>SpokenPages</span>
              </Link>

                <nav className="library-navigation" aria-label="Main navigation">
                    {navItems.map(({label, href}) => {
                        const isActive = href === pathName || (href !== '/' && pathName.startsWith(href));
                        return (
                            <Link href={href} key={label} aria-current={isActive ? 'page' : undefined} className={cn('library-nav-link', isActive && 'is-active')}>
                                {label}
                            </Link>
                        )
                    })}
                    <div className="library-account">
                        <Show when="signed-out">
                            <SignInButton mode="modal">
                                <button className="library-account-button" type="button">
                                    <span className="library-avatar" aria-hidden="true">C</span>
                                    <span>Charlotte</span>
                                </button>
                            </SignInButton>
                        </Show>
                        <Show when="signed-in">
                            <div className="library-account-user">
                                <UserButton />
                                <span>{user?.firstName || "Charlotte"}</span>
                            </div>
                        </Show>
                    </div>
                </nav>
            </div>
        </header>
    )
}
export default Navbar
