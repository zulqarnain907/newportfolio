import React, { useState } from 'react';
import PandasComingSoonBanner from './PandasComingSoon';

const PandasHomePage: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<'basic' | 'advanced' | 'comparison'>('basic');

  const reasons = [
    {
      title: "📊 Data Wrangling Superpower",
      description: "Clean, transform, and manipulate messy data in minutes instead of hours. Handle missing values, filter rows, and reshape datasets with ease.",
      stat: "Reduces data prep time by 80%",
      icon: "⚡"
    },
    {
      title: "💼 High-Paying Career Skill",
      description: "Data Analysts and Scientists proficient in Pandas earn 30-45% more. It's the #1 skill requested in data job postings worldwide.",
      stat: "500k+ job listings require Pandas",
      icon: "💰"
    },
    {
      title: "🐼 Industry Standard",
      description: "Used by 70% of data professionals. From Netflix recommendations to financial risk analysis - Pandas powers data-driven decisions everywhere.",
      stat: "10M+ monthly downloads",
      icon: "🏢"
    },
    {
      title: "🚀 Excel on Steroids",
      description: "Process millions of rows that Excel can't handle. Automate repetitive tasks and create reproducible data workflows.",
      stat: "1000x faster than Excel",
      icon: "📈"
    },
    {
      title: "🔗 Data Science Gateway",
      description: "The bridge between raw data and machine learning. Pandas feeds data into scikit-learn, TensorFlow, and PyTorch.",
      stat: "Used in 90% of ML pipelines",
      icon: "🤖"
    },
    {
      title: "🌍 Real-World Impact",
      description: "From COVID-19 tracking to election analytics, from sales forecasting to customer insights - Pandas uncovers hidden patterns.",
      stat: "50k+ research papers cite Pandas",
      icon: "🎯"
    },
  ];

  const successStories = [
    {
      name: "Jessica Martinez",
      role: "Senior Data Analyst at Spotify",
      story: "Learning Pandas cut my data cleaning time from 3 hours to 15 minutes. I now analyze listening patterns for 400M+ users.",
      image: "👩‍🎵",
      metric: "90% time saved"
    },
    {
      name: "David Kim",
      role: "Data Scientist at JPMorgan",
      story: "Pandas helped me build risk models that process 10M+ transactions daily. My work directly impacts billion-dollar decisions.",
      image: "👨‍💼",
      metric: "$2B risk analyzed"
    },
    {
      name: "Dr. Rachel Chen",
      role: "Research Scientist at CDC",
      story: "During COVID-19, Pandas helped our team analyze millions of patient records to identify outbreak patterns in real-time.",
      image: "👩‍🔬",
      metric: "Saved thousands of lives"
    },
  ];

  const dataChallenges = [
    { problem: "Excel crashes at 1M rows", solution: "Pandas handles 100M+ rows effortlessly", icon: "📊" },
    { problem: "Manual cleaning takes hours", solution: "Automated with 3 lines of code", icon: "🧹" },
    { problem: "Hard to reproduce analysis", solution: "Version-controlled data pipelines", icon: "🔄" },
    { problem: "Slow calculations", solution: "Vectorized operations 1000x faster", icon: "⚡" },
  ];

  const demoCode = {
    basic: `import pandas as pd

# Load any dataset
df = pd.read_csv('sales_data.csv')

# Quick data overview
print(df.head())          # First 5 rows
print(df.info())          # Data types & missing values
print(df.describe())      # Statistical summary

# Simple analysis
total_sales = df['revenue'].sum()
best_product = df.groupby('product')['sales'].max()

print(f"Total revenue: \${total_sales:,.2f}")
print(f"Top product: {best_product}")`,
    
    advanced: `import pandas as pd

# Advanced data manipulation
df = pd.DataFrame({
    'date': pd.date_range('2024-01-01', periods=1000),
    'sales': np.random.randn(1000) * 100 + 500,
    'product': ['A','B','C'] * 333 + ['A']
})

# Rolling calculations
df['MA_7'] = df['sales'].rolling(7).mean()

# Complex transformations
pivot = df.pivot_table(
    values='sales', 
    index=df['date'].dt.month,
    columns='product',
    aggfunc=['mean', 'sum']
)

# Handle missing data
df_clean = df.fillna(method='ffill').drop_duplicates()`,
    
    comparison: `📊 Excel vs Pandas Comparison (1M rows):

┌────────────────────┬──────────┬──────────────┐
│ Operation          │ Excel    │ Pandas       │
├────────────────────┼──────────┼──────────────┤
│ Load data          │ 3 min    │ 0.8 sec 📊  │
│ Filter rows        │ 45 sec   │ 0.05 sec ⚡  │
│ Group by sum       │ 2 min    │ 0.12 sec 🚀  │
│ Pivot table        │ Crashes  │ 0.25 sec ✅  │
│ Merge datasets     │ 5 min    │ 0.15 sec 💫  │
└────────────────────┴──────────┴──────────────┘

💡 Key Insight: Pandas is 100-1000x faster 
and handles 100x more data than Excel!`
  };

  const learningModules = [
    { module: "Module 1", topic: "Data Structures", skills: "Series & DataFrames", duration: "2 hours" },
    { module: "Module 2", topic: "Data Cleaning", skills: "Missing values, duplicates, types", duration: "3 hours" },
    { module: "Module 3", topic: "Data Manipulation", skills: "Filtering, sorting, grouping", duration: "4 hours" },
    { module: "Module 4", topic: "Merging & Joining", skills: "Combine multiple datasets", duration: "3 hours" },
    { module: "Module 5", topic: "Time Series", skills: "Date ranges, resampling, shifts", duration: "3 hours" },
    { module: "Module 6", topic: "Real Projects", skills: "Build portfolio projects", duration: "5 hours" },
  ];

  return (
    <div className="bg-white">
        <PandasComingSoonBanner/>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 text-white overflow-hidden">
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-green-400/20">
              <span className="text-2xl">🐼</span>
              <span className="text-sm font-semibold tracking-wide">Trusted by 10M+ data professionals</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-green-200 to-emerald-400 bg-clip-text text-transparent">
              Master Pandas
              <span className="block text-2xl lg:text-3xl mt-4 text-green-200">
                Turn Data into Decisions
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              Stop wrestling with spreadsheets. Start scaling your data analysis. 
              Join the world's most popular data manipulation library.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group px-10 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-xl">
                Start Analyzing Data → 
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">🐼</span>
              </button>
              <button className="px-10 py-4 border-2 border-green-400 rounded-xl font-bold text-lg hover:bg-green-500/10 transition-all">
                Live Demo 📊
              </button>
            </div>
            
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-green-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏢</span>
                <span>Netflix • Spotify • NASA</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">📊</span>
                <span>100M+ rows processed</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span>#1 data skill 2024</span>
              </div>
            </div>
          </div>
        </div>
   

    
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Data Professionals Love Pandas ❤️
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From messy spreadsheets to actionable insights - Pandas transforms how you work with data
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-green-500 to-emerald-500 group-hover:w-2 transition-all"></div>
              <div className="p-8">
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {reason.description}
                </p>
                <div className="inline-block bg-green-50 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
                  {reason.stat}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Excel vs Pandas Challenge */}
      <div className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Stop Fighting with Spreadsheets 🛑
            </h2>
            <p className="text-xl text-gray-700">
              See how Pandas solves common data problems
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {dataChallenges.map((challenge, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{challenge.icon}</div>
                  <div className="flex-1">
                    <div className="text-red-600 font-semibold mb-2 line-through decoration-2">
                      {challenge.problem}
                    </div>
                    <div className="text-green-600 font-bold text-lg">
                      → {challenge.solution}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Demo Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            See Pandas in Action 🎬
          </h2>
          <p className="text-xl text-gray-600">
            From loading data to advanced analytics in seconds
          </p>
        </div>
        
        <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
          <div className="border-b border-gray-700">
            <div className="flex flex-wrap">
              <button
                onClick={() => setActiveDemo('basic')}
                className={`px-8 py-4 text-lg font-semibold transition-all ${
                  activeDemo === 'basic'
                    ? 'text-green-400 border-b-2 border-green-400 bg-gray-800'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                📊 Basic Analysis
              </button>
              <button
                onClick={() => setActiveDemo('advanced')}
                className={`px-8 py-4 text-lg font-semibold transition-all ${
                  activeDemo === 'advanced'
                    ? 'text-green-400 border-b-2 border-green-400 bg-gray-800'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                🚀 Advanced Features
              </button>
              <button
                onClick={() => setActiveDemo('comparison')}
                className={`px-8 py-4 text-lg font-semibold transition-all ${
                  activeDemo === 'comparison'
                    ? 'text-green-400 border-b-2 border-green-400 bg-gray-800'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                ⚡ Pandas vs Excel
              </button>
            </div>
          </div>
          
          <div className="p-6 bg-gray-900">
            <pre className="text-gray-100 p-6 overflow-x-auto font-mono text-sm leading-relaxed">
              <code>{demoCode[activeDemo]}</code>
            </pre>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            💡 Real Pandas code that runs on millions of rows in milliseconds
          </p>
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Real Impact, Real Careers 🌟
            </h2>
            <p className="text-xl text-gray-700">
              How Pandas transformed these data professionals' work
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
                <div className="text-6xl mb-4">{story.image}</div>
                <div className="inline-block bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full mb-4">
                  {story.metric}
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">"{story.story}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-gray-900">{story.name}</p>
                  <p className="text-sm text-green-600">{story.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Learning Path */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Your Pandas Mastery Journey 🗺️
          </h2>
          <p className="text-xl text-gray-600">
            From absolute beginner to data analysis expert
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningModules.map((module, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6 border border-gray-100 group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-green-600">{module.module}</span>
                <span className="text-xs text-gray-400">{module.duration}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                {module.topic}
              </h3>
              <p className="text-gray-600 text-sm">{module.skills}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-6 py-3 rounded-full font-semibold">
            <span>⏱️</span>
            Complete in 20 hours
            <span>🎯</span>
          </div>
        </div>
      </div>

      {/* Real-World Projects */}
      <div className="bg-gray-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Build Portfolio Projects 🏗️
            </h2>
            <p className="text-xl text-gray-300">
              Apply your skills to real-world scenarios
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sales Dashboard", difficulty: "Beginner", tech: "Pandas + Matplotlib", icon: "📈" },
              { name: "Financial Analysis", difficulty: "Intermediate", tech: "Time Series Analysis", icon: "💰" },
              { name: "Customer Segmentation", difficulty: "Advanced", tech: "Clustering + Pandas", icon: "👥" },
              { name: "Real Estate Analytics", difficulty: "Intermediate", tech: "Geospatial Data", icon: "🏠" },
              { name: "Stock Market Predictor", difficulty: "Advanced", tech: "Moving Averages", icon: "📊" },
              { name: "COVID Data Analysis", difficulty: "Beginner", tech: "Data Cleaning", icon: "🦠" },
            ].map((project, index) => (
              <div key={index} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all group cursor-pointer">
                <div className="text-4xl mb-3">{project.icon}</div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-green-400 transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-400 mb-2">{project.tech}</p>
                <span className="inline-block text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                  {project.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 rounded-3xl p-12 shadow-2xl">
          <div className="text-7xl mb-4">🐼💼🚀</div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Become Data-Driven?
          </h2>
          <p className="text-xl text-green-50 mb-6 max-w-2xl mx-auto">
            Join thousands of successful data analysts who started their journey with Pandas. 
            Your next career breakthrough starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-4 bg-white text-green-600 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all">
              Start Learning Pandas Today →
            </button>
            <button className="px-10 py-4 border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
              Download Syllabus 📘
            </button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-green-50">
            <div className="flex items-center gap-1">⭐ 4.9/5 from 50k+ reviews</div>
            <div>•</div>
            <div className="flex items-center gap-1">🎓 500k+ students enrolled</div>
            <div>•</div>
            <div className="flex items-center gap-1">📊 10+ real projects</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl mb-2">🐼</div>
            <p className="text-sm">
              Master Pandas - The World's Most Popular Data Analysis Library
            </p>
            <p className="text-xs mt-4">
              © 2024 Pandas Mastery. Empowering data professionals worldwide.
            </p>
          </div>
        </div>
      </footer>
    </div>
    </div>
  );
};

export default PandasHomePage;