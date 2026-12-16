function LoadingState() {
    return (
        <div
            role="status"
            className="flex flex-col items-center justify-center py-12 gap-3"
        >
            <div
                aria-hidden="true"
                className="w-8 h-8 border-gray-200
                    border-t-[#10765D] rounded-full animate-spin"
            />

            <p className="text-sm text-gray-500">
                Loading projects...
            </p>
        </div>
    );
}

export default LoadingState;