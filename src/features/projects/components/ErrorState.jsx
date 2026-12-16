function ErrorState({
    message = "Unable to load projects. Please try again later.",
}) {
    return (
        <div role="alert" className="py-12 text-center">
            <p className="text-sm text-red-700">
                {message}
            </p>
        </div>
    );
}

export default ErrorState;