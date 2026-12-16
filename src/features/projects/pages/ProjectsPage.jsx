import { useState } from "react";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Navbar from "../../../components/Navbar";
import ProjectCard from "../../../components/ProjectCard";

import LoadingState from "../components/LoadingState";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";

import useProjects from "../hooks/useProjects";

function ProjectsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [submittedQuery, setSubmittedQuery] = useState("");

    const { projects, loading, error } = useProjects();
    
    // Handle search submission
    const handleSearch = (event) => {
        event.preventDefault();
        setSubmittedQuery(searchQuery.trim());
    };
    
    // Search projects by name or description
    const filteredProjects = projects.filter((project) => {
        const query = submittedQuery.toLowerCase();

        return (
            project.name.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query)
        );
    });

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
                <section className="mt-5">

                    <h2 className="text-lg font-semibold text-[#202622]">
                        All projects
                    </h2>

                    {/* Loading state */}
                    {loading ? (
                        <LoadingState />

                    /* Error state */
                    ) : error ? (
                        <ErrorState message={error} />

                    /* Empty state */
                    ) : filteredProjects.length === 0 ? (
                        <EmptyState />

                    /* Success state */
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2
                            lg:grid-cols-3 gap-4 mt-3">

                            {filteredProjects.map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}

                        </div>
                    )}
                    
                </section>

            </main>
        </div>
    );
}

export default ProjectsPage;