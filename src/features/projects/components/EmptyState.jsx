function EmptyState({
    message = "No projects found",
}) {
    return (
        <div role="status" className="py-12 text-center">
            <p className="text-sm text-gray-500">
                {message}
            </p>
        </div>
    );
}

export default EmptyState;