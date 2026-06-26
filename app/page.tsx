"use client";
import Image from "next/image";
import { useState } from "react";
import LoginModal from "./components/LoginModal";

export default function Home() {
  const [openLogin, setOpenLogin] = useState(false);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-blue-700">
              Automated Visual Validation System
            </h1>
            <p className="text-xs text-gray-500">
              Taysan Resettlement Integrated School
            </p>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-blue-600">
              About
            </a>
            <a href="#features" className="hover:text-blue-600">
              Features
            </a>
            <a href="#contact" className="hover:text-blue-600">
              Contact
            </a>
          </div>

          <button 
            onClick={() => setOpenLogin(true)}
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 transition">
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-24">
        <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 lg:flex-row">
          {/* Left */}
          <div className="flex-1">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              School Automation
            </span>

            <h2 className="mt-6 text-5xl font-bold leading-tight">
              Automated
              <span className="text-blue-600"> Visual Validation </span>
              System
            </h2>

            <p className="mt-6 text-lg text-gray-600">
              Streamlining student identity verification and visual validation
              processes for Taysan Resettlement Integrated School through an
              efficient, secure, and intelligent platform.
            </p>

            <div className="mt-8 flex gap-4">
              <button onClick={() => setOpenLogin(true)} className="rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition">
                Get Started
              </button>

              <button className="rounded-xl border border-gray-300 px-6 py-3 hover:bg-gray-100 transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="flex-1 flex justify-center">
            <div className="flex h-[380px] w-full max-w-md items-center justify-center rounded-3xl border-2 border-dashed border-gray-300 bg-white shadow-lg">
              <span className="text-gray-400">
                System Illustration / Dashboard Preview
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
        <section id="features" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold">System Features</h2>
              <p className="mt-4 text-gray-600">
                The Automated Visual Validation System leverages modern technologies
                to streamline document validation, improve data accuracy, and reduce
                manual workload for Taysan Resettlement Integrated School.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Image Processing",
                  description:
                    "Processes scanned student documents and images to prepare them for automated analysis and validation.",
                  icon: "🖼️",
                },
                {
                  title: "Pattern Matching",
                  description:
                    "Identifies similarities and inconsistencies by comparing extracted information with existing records.",
                  icon: "🔍",
                },
                {
                  title: "Automated Validation Data Extraction",
                  description:
                    "Extracts information from documents while performing error detection, name verification, and consistency checking.",
                  icon: "📄",
                },
                {
                  title: "Reduction of Clerical Workload",
                  description:
                    "Automates repetitive validation tasks, minimizing manual work and improving operational efficiency.",
                  icon: "⚡",
                },
                {
                  title: "Machine Learning",
                  description:
                    "Uses intelligent algorithms to improve recognition accuracy and adapt to different document formats.",
                  icon: "🧠",
                },
                {
                  title: "Automated Validation Engine",
                  description:
                    "Automatically generates error reports, validation summaries, and corrected forms for administrators.",
                  icon: "✅",
                },
                {
                  title: "Supports Data-Driven Decision Making",
                  description:
                    "Provides reliable and validated information that helps school administrators make informed decisions.",
                  icon: "📊",
                },
                {
                  title: "Centralized Database",
                  description:
                    "Securely stores validated student records in a centralized repository for easy retrieval and management.",
                  icon: "🗄️",
                },
                {
                  title: "Optical Character Recognition (OCR)",
                  description:
                    "Converts printed or handwritten text from scanned documents into editable and searchable digital data.",
                  icon: "🔠",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-gray-200 bg-gray-50 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-600 hover:bg-white hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl transition group-hover:bg-blue-600 group-hover:text-white">
                    {feature.icon}
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* About */}
      <section
        id="about"
        className="py-24"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 px-6 lg:flex-row">
          <div className="flex-1">
            <div className="flex h-[350px] items-center justify-center rounded-3xl border-2 border-dashed border-gray-300 bg-white">
              <span className="text-gray-400">
                School Image Placeholder
              </span>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-4xl font-bold">
              About the System
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              The Automated Visual Validation System is designed to improve
              student verification through image-based validation techniques.
              It minimizes manual processes while enhancing security,
              efficiency, and record management within Taysan Resettlement
              Integrated School.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-4xl font-bold">
            Ready to Modernize Student Validation?
          </h2>

          <p className="mt-5 text-blue-100">
            Experience a smarter and more secure approach to student identity
            verification.
          </p>

          <button className="mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 hover:bg-gray-100 transition">
            Access the System
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t bg-white py-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <div>
            <h3 className="font-semibold">
              Automated Visual Validation System
            </h3>

            <p className="text-sm text-gray-500">
              Taysan Resettlement Integrated School
            </p>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </footer>

      <LoginModal
        isOpen={openLogin}
        onClose={() => setOpenLogin(false)}
      />
    </main>
  );
}