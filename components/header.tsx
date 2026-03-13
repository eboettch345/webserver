import Link from "next/link";

export default function Header() {
    return(

        <div className="border-2 border-white px-6 py-4">
            <nav className="flex items-center space-x-8">

                <Link className="font-bold" href="/">Homepage</Link>
                <Link href="/content">Content</Link>
                <Link href="/about">About</Link>


            </nav>


        </div>

    )
}