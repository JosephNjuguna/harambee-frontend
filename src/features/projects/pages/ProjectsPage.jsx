import { useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Navbar from "../../../components/Navbar";

function ProjectsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = (event) => {
        event.preventDefault();
        console.log(searchQuery);
    };

    return (
        <div className="min-h-screen bg-[#F8F8F6]">

            {/* Navigation bar */}
            <Navbar />
            
            <main className="max-w-6xl mx-auto px-6 py-8">

                {/* Heading */}
                <h1 className="text-3xl md:text-4xl font-bold text-[#202622] max-w-lg">
                    Back the ideas your community believes in.
                </h1>

                {/* Description */}
                <p className="mt-3 text-sm text-gray-600 max-w-md">
                    Browse open projects. No account needed to look
                    around. Sign in when you are ready to support
                    or comment.
                </p>

                <form
                    onSubmit={handleSearch}
                    className="flex items-center gap-2 mt-4 max-w-xl"
                >
                    <Input
                        type="search"
                        value={searchQuery}
                        onChange={(event) =>
                            setSearchQuery(event.target.value)
                        }
                        placeholder="Search projects"
                    />

                    <Button type="submit" variant="primary">
                        Search
                    </Button>
                </form>

                {/* Projects heading */}
                <h2 className="mt-5 text-lg font-semibold text-[#202622]">
                    All projects
                </h2>

            </main>
        </div>
    );
}

export default ProjectsPage;