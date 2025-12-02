import { FaCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function HomeAbout() {
    return (
        <section className="max-w-6xl mx-auto px-4 py-12">
            {/* Header */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold uppercase tracking-wider">
                    More About Us
                </h3>

                <div className="mt-2 w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-2 bg-yellow-400 w-32 rounded-full" />
                </div>
            </div>

            {/* About Text + Features + Images */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                {/* About Text & Checklist */}
                <div className="space-y-6">
                    <div>
                        <h1 classname="text-3xl font-extrabold tracking-tight mb-2">TheJavaScriptSchool</h1>
                        <p className="text-gray-600 leading-relaxed">
                            TheJavaScriptSchool gives beginners a direct, structured path to becoming full-stack JavaScript developers. Clear lessons, real examples, and zero noise.
                        </p>
                    </div>

                    {/* Checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                            "Step-by-Step Learning Path.",
                            "Frontend to Backend in One Place.",
                            "Clear, Beginner-Friendly Content.",
                            "Practical Projects and Real Examples.",
                            "No Scattered Resources.",
                            "Stay Motivated and On Track.",
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition"
                            >
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-green-100 text-green-600">
                                    <FaCheck className="text-sm" />
                                </span>
                                <p className="text-sm text-gray-700">{item}</p>
                            </div>
                        ))}
                    </div>

                    {/* Link */}
                    <Link
                        to="/about"
                        className="inline-block text-yellow-600 text-sm font-medium hover:underline mt-4"
                    >
                        see more...
                    </Link>
                </div>

                {/* Side Images */}
                <div className="grid grid-cols-2 gap-4">
                    <img
                        src="images/code_pic.webp"
                        alt="code_picture"
                        className="w-full h-48 object-cover rounded-xl shadow-sm hover:shadow-md transition"
                    />
                    <img
                        src="images/code_pic1.webp"
                        alt="code_picture2"
                        className="w-full h-48 object-cover rounded-xl shadow-sm hover:shadow-md transition"
                    />
                </div>
            </div>

           
        </section>
    );
}
