import React from 'react'
import Link from "next/link";
import Image from "next/image";
import Navitems from "@/components/Navitems";
import UserDropDown from "@/components/UserDropDown";

const Header = () => {
    return (
        <header className="sticky top-0 header">
            <div className="container header-wrapper">
                <Link href="/">
                    <Image src="/assets/icons/logo.svg" alt="stock logo" width={140} height={32} className={"h-8 cursor-pointer w-auto"} />
                </Link>
                <nav className="hidden sm:block">
                    <Navitems/>
                </nav>
                <UserDropDown/>
            </div>
        </header>
    )
}
export default Header
