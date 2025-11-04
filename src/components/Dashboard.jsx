import React from "react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-white p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div className="text-2xl font-bold text-white">duolingo</div>
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <span className="text-green-500 font-bold">U</span>
        </div>
      </header>

      {/* Welcome Section */}
      <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Good morning! 🌟
        </h1>
        <p className="text-gray-600">Ready to learn Spanish today?</p>
      </div>

      {/* Progress Section */}
      <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Your streak</h2>
          <span className="text-green-500 font-bold">7 days 🔥</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-green-500 h-4 rounded-full"
            style={{ width: "75%" }}
          ></div>
        </div>
      </div>

      {/* Start Lesson Button */}
      <button className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-green-600 transition-colors">
        Start Today's Lesson
      </button>
    </div>
  );
};

export default Dashboard;
