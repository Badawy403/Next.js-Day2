import React from 'react'

const Quotes = ({ quotes }) => {
    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Inspirational Quotes
            </h2>

            <div className="space-y-4">
                {quotes.quotes.map((quote) => (
                    <div
                        key={quote.id}
                        className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition duration-300"
                    >
                        <p className="text-lg text-gray-700 leading-relaxed italic">
                            “{quote.quote}”
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Quotes