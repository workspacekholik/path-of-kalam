export default function LoadingScreen() {
    return (
        <div className="fixed inset-0 bg-[#FFFBF0] flex flex-col items-center justify-center z-50">
            <div className="text-6xl animate-bounce mb-4">📖</div>
            <p className="text-amber-900 font-bold text-lg animate-pulse">Memuat...</p>
            <div className="flex gap-2 mt-2">
                <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
            </div>
        </div>
    );
}
