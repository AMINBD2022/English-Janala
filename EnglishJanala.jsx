import React, { useState, useEffect } from "react";
import {
  BookOpenIcon,
  QuestionMarkCircleIcon,
  ArrowRightOnRectangleIcon,
  SpeakerWaveIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";

const EnglishJanala = () => {
  const [lessons, setLessons] = useState([]);
  const [words, setWords] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load lessons on component mount
  useEffect(() => {
    loadLessons();
  }, []);

  // Auto-load first lesson when lessons are loaded
  useEffect(() => {
    if (lessons.length > 0 && !activeLesson) {
      const firstLesson = lessons[0];
      loadLevelWords(firstLesson.level_no);
    }
  }, [lessons, activeLesson]);

  const loadLessons = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://openapi.programming-hero.com/api/levels/all"
      );
      const data = await response.json();
      setLessons(data.data || []);
    } catch (err) {
      setError("Failed to load lessons");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadLevelWords = async (levelId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://openapi.programming-hero.com/api/level/${levelId}`
      );
      const data = await response.json();
      setWords(data.data || []);
      setActiveLesson(levelId);
    } catch (err) {
      setError("Failed to load words");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadWordDetails = async (wordId) => {
    try {
      const response = await fetch(
        `https://openapi.programming-hero.com/api/word/${wordId}`
      );
      const data = await response.json();
      setSelectedWord(data.data);
      setIsModalOpen(true);
    } catch (err) {
      console.error("Failed to load word details:", err);
    }
  };

  const speakWord = (word) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-blue-100">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-2xl font-bold text-gray-800">
                  English
                </span>
                <span className="text-2xl font-bold text-blue-600 font-bangla">
                  জানালা
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                <QuestionMarkCircleIcon className="w-5 h-5" />
                <span>FAQ</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                <BookOpenIcon className="w-5 h-5" />
                <span>Learn</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors">
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="p-2 text-gray-600 hover:text-blue-600">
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
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-blue-600">English</span> is Easy
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl font-bangla">
              আজ থেকেই আপনার ভাষা শেখার যাত্রা শুরু করুন। আপনি যদি নতুন হন অথবা
              আপনার দক্ষতা বাড়াতে চান, আমাদের Interactive Lessons আপনাকে নিয়ে
              যাবে অন্য একটি Level এ
            </p>

            {/* Login Form */}
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto lg:mx-0">
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <input
                    type="password"
                    placeholder="Enter Password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  Get Started
                </button>
              </form>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <img
                src="./images/hero-student.png"
                alt="Student learning English"
                className="relative z-10 w-full max-w-lg mx-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lessons Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-blue-600">Let's</span> Learn Vocabularies
          </h2>
          <p className="text-gray-600 text-lg">
            Choose a lesson to start your learning journey
          </p>
        </div>

        {/* Lesson Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {loading && lessons.length === 0 ? (
            <div className="flex items-center space-x-2 text-blue-600">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span>Loading lessons...</span>
            </div>
          ) : (
            lessons.map((lesson) => (
              <button
                key={lesson.level_no}
                onClick={() => loadLevelWords(lesson.level_no)}
                disabled={loading}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
                  activeLesson === lesson.level_no
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-blue-600 border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50"
                }`}
              >
                {loading && activeLesson === lesson.level_no ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                ) : (
                  <BookOpenIcon className="w-5 h-5" />
                )}
                <span>Learn - {lesson.level_no}</span>
              </button>
            ))
          )}
        </div>

        {/* Words Container */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          {loading && (!words.length || !activeLesson) ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">
                {!lessons.length
                  ? "Loading lessons..."
                  : "Loading default lesson..."}
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-500 text-2xl">⚠️</span>
              </div>
              <p className="text-red-600 font-semibold">{error}</p>
            </div>
          ) : words.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpenIcon className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-500 font-bangla">
                {activeLesson
                  ? "এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।"
                  : "আপনি এখনো কোন Lesson Select করেন নি"}
              </p>
              <h3 className="text-2xl font-bold text-gray-700">
                {activeLesson ? "নেক্সট" : "একটি"}{" "}
                <span className="text-blue-600">Lesson Select</span> করুন।
              </h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {words.map((word) => (
                <div
                  key={word.id}
                  className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-800">
                      {word.word}
                    </h3>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-500 uppercase tracking-wide">
                        Meaning / Pronunciation
                      </p>
                      <p className="text-lg font-semibold">
                        <span className="text-blue-600 font-bangla">
                          {word.meaning || "খালি"}
                        </span>
                        <span className="text-gray-400 mx-2">/</span>
                        <span className="text-green-600">
                          {word.pronunciation || "খালি"}
                        </span>
                      </p>
                    </div>
                    <div className="flex justify-between pt-4">
                      <button
                        onClick={() => loadWordDetails(word.id)}
                        className="flex items-center justify-center w-12 h-12 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-full transition-colors"
                        title="View Details"
                      >
                        <InformationCircleIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => speakWord(word.word)}
                        className="flex items-center justify-center w-12 h-12 bg-green-100 hover:bg-green-200 text-green-600 rounded-full transition-colors"
                        title="Pronounce"
                      >
                        <SpeakerWaveIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && selectedWord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 transform transition-all">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-gray-800">
                  {selectedWord.word}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">
                    Meaning
                  </p>
                  <p className="text-lg font-semibold text-blue-600 font-bangla">
                    {selectedWord.meaning || "No meaning available"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide">
                    Pronunciation
                  </p>
                  <p className="text-lg font-semibold text-green-600">
                    {selectedWord.pronunciation || "No pronunciation available"}
                  </p>
                </div>
                {selectedWord.example && (
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">
                      Example
                    </p>
                    <p className="text-gray-700 italic">
                      "{selectedWord.example}"
                    </p>
                  </div>
                )}
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => speakWord(selectedWord.word)}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                >
                  <SpeakerWaveIcon className="w-4 h-4" />
                  <span>Pronounce</span>
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnglishJanala;
