import Link from "next/link";

export default function Navbar() {
    return (
        <header className="border-b border-gray-2000 bg-white">
            <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-4">
                 <Link href="/" className="text-lg font-semibold text-slate-900">Product Admin</Link>
           
                <button className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                   Logout
               </button>
            </div>

        </header>
    )
}
