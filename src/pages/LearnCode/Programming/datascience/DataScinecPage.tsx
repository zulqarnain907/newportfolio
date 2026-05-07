import React from 'react';
import DataScienceComingSoonBanner from './ComingSoon';

const DataScienceTutorialPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      <DataScienceComingSoonBanner/>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated data stream background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute text-cyan-400 font-mono text-xs animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                }}
              >
                {Math.random() > 0.5 ? '0101' : '1010'}
              </div>
            ))}
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-500/30 mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></span>
              <span className="text-sm font-medium text-blue-300">#1 Data Science Program</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white">Unlock the Power of</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Data Science
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              Master statistics, machine learning, and AI to extract insights from data.
              Transform raw data into actionable intelligence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105">
                Start Learning Free →
              </button>
              <button className="px-8 py-3 border border-gray-600 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-400 transition-all duration-300">
                View Curriculum
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-blue-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-gray-800 border-b bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-400">200+</div>
              <div className="text-gray-400 mt-2">Hours of Content</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-400">50+</div>
              <div className="text-gray-400 mt-2">Real-world Projects</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-400">15+</div>
              <div className="text-gray-400 mt-2">Industry Tools</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-400">100%</div>
              <div className="text-gray-400 mt-2">Job Assistance</div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Data Science Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-4">
              INTRODUCTION
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              What is <span className="text-blue-400">Data Science?</span>
            </h2>
            <p className="text-gray-300 text-lg mb-4 leading-relaxed">
              Data science is an interdisciplinary field that uses scientific methods, processes, 
              algorithms, and systems to extract knowledge and insights from structured and 
              unstructured data.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              It combines statistics, mathematics, programming, and domain expertise to solve 
              complex problems and drive decision-making.
            </p>
            <div className="mt-6 flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-300">Statistics</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                <span className="text-sm text-gray-300">Machine Learning</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                <span className="text-sm text-gray-300">Data Visualization</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl p-6 border border-blue-500/30">
            <h3 className="text-xl font-semibold mb-4 text-center">The Data Science Lifecycle</h3>
            <div className="space-y-4">
              {[
                { step: "1", title: "Data Collection", desc: "Gather raw data from various sources" },
                { step: "2", title: "Data Cleaning", desc: "Process and prepare data for analysis" },
                { step: "3", title: "Exploration & Visualization", desc: "Understand patterns and trends" },
                { step: "4", title: "Model Building", desc: "Apply ML algorithms to make predictions" },
                { step: "5", title: "Deployment", desc: "Put models into production" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center text-blue-400 font-bold">
                    {item.step}
                  </div>
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-gray-400 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Topics Section */}
      <section className="bg-black/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-4">
              CURRICULUM
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What You'll Learn</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Comprehensive curriculum covering all essential data science domains
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Python for Data Science",
                description: "NumPy, Pandas, Matplotlib, Seaborn, and data manipulation",
                icon: "🐍",
                level: "Beginner to Advanced",
                color: "from-yellow-500 to-orange-500"
              },
              {
                title: "Statistics & Probability",
                description: "Descriptive stats, inferential stats, hypothesis testing, distributions",
                icon: "📊",
                level: "Core Fundamentals",
                color: "from-green-500 to-emerald-500"
              },
              {
                title: "Machine Learning",
                description: "Regression, classification, clustering, ensemble methods",
                icon: "🤖",
                level: "Intermediate",
                color: "from-purple-500 to-pink-500"
              },
              {
                title: "Deep Learning",
                description: "Neural networks, CNNs, RNNs, TensorFlow, PyTorch",
                icon: "🧠",
                level: "Advanced",
                color: "from-red-500 to-orange-500"
              },
              {
                title: "Data Visualization",
                description: "Tableau, Power BI, Plotly, interactive dashboards",
                icon: "📈",
                level: "Intermediate",
                color: "from-cyan-500 to-blue-500"
              },
              {
                title: "Big Data Analytics",
                description: "Spark, Hadoop, SQL, NoSQL, data warehouses",
                icon: "⚡",
                level: "Advanced",
                color: "from-indigo-500 to-purple-500"
              }
            ].map((topic, idx) => (
              <div key={idx} className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-1">
                <div className="text-4xl mb-4">{topic.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
                <p className="text-gray-400 text-sm mb-3">{topic.description}</p>
                <div className="inline-block px-2 py-1 bg-blue-500/20 rounded text-xs text-blue-400">
                  {topic.level}
                </div>
                <div className={`mt-4 h-0.5 w-16 bg-gradient-to-r ${topic.color} rounded-full`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-4">
            INDUSTRY TOOLS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tools You'll Master</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Hands-on training with professional data science tools and libraries
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Python", desc: "Primary Programming Language", icon: "🐍" },
            { name: "Pandas", desc: "Data Manipulation", icon: "🐼" },
            { name: "NumPy", desc: "Numerical Computing", icon: "🔢" },
            { name: "Scikit-learn", desc: "Machine Learning", icon: "🤖" },
            { name: "TensorFlow", desc: "Deep Learning", icon: "🧮" },
            { name: "Tableau", desc: "Data Visualization", icon: "📊" },
            { name: "SQL", desc: "Database Querying", icon: "🗄️" },
            { name: "Jupyter", desc: "Interactive Computing", icon: "📓" }
          ].map((tool, idx) => (
            <div key={idx} className="bg-gray-800/30 rounded-lg p-4 text-center border border-gray-700 hover:border-blue-500/50 hover:bg-gray-800/50 transition-all duration-300">
              <div className="text-2xl mb-2">{tool.icon}</div>
              <div className="font-semibold text-blue-400 text-sm">{tool.name}</div>
              <div className="text-gray-500 text-xs mt-1">{tool.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Path */}
      <section className="bg-black/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-4">
              ROADMAP
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Learning Path</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Structured curriculum to take you from beginner to job-ready data scientist
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 to-cyan-500"></div>
            
            <div className="space-y-12">
              {[
                { month: "Months 1-2", title: "Foundations", topics: ["Python Basics", "SQL", "Statistics", "Data Structures"] },
                { month: "Months 3-4", title: "Data Analysis", topics: ["Pandas", "NumPy", "Data Cleaning", "Visualization"] },
                { month: "Months 5-6", title: "Machine Learning", topics: ["Regression", "Classification", "Clustering", "Model Evaluation"] },
                { month: "Months 7-8", title: "Advanced Topics", topics: ["Deep Learning", "NLP", "Big Data", "Cloud Computing"] },
                { month: "Months 9-10", title: "Portfolio Projects", topics: ["Capstone Projects", "Kaggle Competitions", "Real-world Problems"] }
              ].map((phase, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row gap-6 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1 md:text-right">
                    <div className="bg-blue-500/20 inline-block px-3 py-1 rounded-full text-blue-400 text-sm font-mono mb-2">
                      {phase.month}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{phase.title}</h3>
                    <div className="flex flex-wrap gap-2 justify-start md:justify-end">
                      {phase.topics.map((topic, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-center md:w-24">
                    <div className="w-8 h-8 rounded-full bg-blue-500 border-4 border-gray-900 z-10 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-4">
            HANDS-ON PROJECTS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Real-World Projects</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Build an impressive portfolio with industry-relevant projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Customer Churn Prediction",
              desc: "Build ML models to predict which customers are likely to leave",
              tech: "Python, Scikit-learn, XGBoost",
              difficulty: "Intermediate"
            },
            {
              title: "Sales Forecasting Dashboard",
              desc: "Create time series forecasts and interactive dashboards",
              tech: "Prophet, Tableau, Pandas",
              difficulty: "Intermediate"
            },
            {
              title: "Image Classification System",
              desc: "Build a CNN to classify images with high accuracy",
              tech: "TensorFlow, Keras, Computer Vision",
              difficulty: "Advanced"
            },
            {
              title: "Recommendation Engine",
              desc: "Build a collaborative filtering recommendation system",
              tech: "Surprise, Matrix Factorization, Streamlit",
              difficulty: "Advanced"
            }
          ].map((project, idx) => (
            <div key={idx} className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-3">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tech.split(', ').map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-blue-500/20 rounded text-xs text-blue-400">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="inline-block px-2 py-1 bg-gray-700 rounded text-xs text-gray-400">
                {project.difficulty}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Career Path Section */}
      <section className="bg-black/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm font-semibold mb-4">
              CAREER OPPORTUNITIES
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Career Paths in Data Science</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              High-demand roles with competitive salaries
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Data Scientist", salary: "$120k - $180k", demand: "Very High", icon: "🔬" },
              { title: "Data Analyst", salary: "$70k - $110k", demand: "High", icon: "📊" },
              { title: "ML Engineer", salary: "$130k - $200k", demand: "Extremely High", icon: "🤖" },
              { title: "Business Analyst", salary: "$75k - $120k", demand: "High", icon: "💼" },
              { title: "Data Engineer", salary: "$110k - $160k", demand: "Very High", icon: "🏗️" },
              { title: "AI Researcher", salary: "$140k - $220k", demand: "Growing", icon: "🧪" }
            ].map((role, idx) => (
              <div key={idx} className="text-center p-6 rounded-xl bg-gray-800/30 border border-gray-700 hover:border-blue-500/50 transition-all duration-300">
                <div className="text-3xl mb-3">{role.icon}</div>
                <h3 className="text-lg font-semibold mb-1">{role.title}</h3>
                <p className="text-blue-400 font-bold text-sm">{role.salary}</p>
                <p className="text-gray-500 text-xs mt-2">Demand: {role.demand}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10"></div>
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Become a Data Scientist?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join 50,000+ students who have launched their data science careers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
              Start Free Course →
            </button>
            <button className="px-8 py-3 border border-gray-600 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-400 transition-all duration-300">
              Download Syllabus
            </button>
          </div>
          <p className="text-gray-500 text-sm mt-6">* Includes 7-day free trial. No commitment required.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
          <p>© 2024 Data Science Academy. Empowering the next generation of data scientists.</p>
          <p className="mt-2 text-xs">📊 Industry-recognized certification upon completion</p>
        </div>
      </footer>
    </div>
  );
};

export default DataScienceTutorialPage;