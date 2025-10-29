export default function TopNavBar({ onMenuToggle }) {
    const currentDate = new Date().toLocaleString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        day: "2-digit",
        month: "short",
    });

    return (
        <header className="bg-[rgb(59,142,185)] text-white fixed top-0 left-0 right-0 z-50 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3">
                {/* Left Side - Logo and Menu */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={onMenuToggle}
                        className="lg:hidden text-white hover:bg-white/10 p-2 rounded"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                            <div className="w-6 h-6 bg-red-500 rounded transform rotate-45"></div>
                            <div className="w-6 h-6 bg-yellow-400 rounded transform rotate-45"></div>
                            <div className="w-6 h-6 bg-green-500 rounded transform rotate-45"></div>
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-bold">ECM</h1>
                            <p className="text-xs text-white/90">
                                Product Dashboard
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Time and User Info */}
                <div className="flex items-center gap-4">
                    <div className="hidden md:block text-right text-sm">
                        <div className="font-semibold">
                            {currentDate.split(",")[0]}
                        </div>
                        <div className="text-white/90 text-xs">
                            {currentDate.split(",")[1]}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="hover:bg-white/10 p-2 rounded">
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>
                        </button>
                        <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded">
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                            <span className="text-sm font-medium hidden sm:inline">
                                admin
                            </span>
                            <span className="text-xs text-white/90 hidden md:inline">
                                Administrator
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
