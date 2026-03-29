import { useState } from "react";

import { Button } from "../../components/ui/button";
import { 
  Search,
  BookOpen,
  Code,
  Database,
  Cloud,
  Laptop,
  FileQuestion,
  ChevronRight,
  Star,
  TrendingUp,
  Users,
  Award,
  Filter,
  ArrowRight
} from "lucide-react";
import { Footer } from "../../components/layout/Footer";

const InterviewTopicsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    { name: "All", icon: BookOpen, count: 50 },
    { name: "Technical Interview", icon: Code, count: 8 },
    { name: "Java & Backend", icon: Laptop, count: 8 },
    { name: "Python Frameworks", icon: Code, count: 4 },
    { name: "Web Development", icon: Laptop, count: 10 },
    { name: "Database", icon: Database, count: 7 },
    { name: "Core CS", icon: BookOpen, count: 4 },
    { name: "Data, Cloud & Tools", icon: Cloud, count: 4 },
    { name: "Software Testing", icon: FileQuestion, count: 5 },
    { name: "MCQs", icon: Award, count: 10 }
  ];

  const interviewTopics = [
    {
      category: "Technical Interview",
      topics: [
        { name: "Python Interview Questions", level: "All Levels", questions: 150, popular: true },
        { name: "Java Interview Questions", level: "All Levels", questions: 180, popular: true },
        { name: "C Interview Questions", level: "Beginner", questions: 120, popular: false },
        { name: "C++ Interview Questions", level: "Intermediate", questions: 140, popular: true },
        { name: "C# Interview Questions", level: "Intermediate", questions: 110, popular: false },
        { name: ".NET Interview Questions", level: "Advanced", questions: 95, popular: false },
        { name: "HR Interview Questions", level: "All Levels", questions: 80, popular: true },
        { name: "Technical Round Questions", level: "All Levels", questions: 200, popular: true }
      ]
    },
    {
      category: "Java & Backend",
      topics: [
        { name: "Spring Boot Interview Questions", level: "Advanced", questions: 125, popular: true },
        { name: "Spring Interview Questions", level: "Intermediate", questions: 115, popular: true },
        { name: "Hibernate Interview Questions", level: "Intermediate", questions: 95, popular: false },
        { name: "JDBC Interview Questions", level: "Beginner", questions: 70, popular: false },
        { name: "Servlet Interview Questions", level: "Beginner", questions: 85, popular: false },
        { name: "Maven Interview Questions", level: "Intermediate", questions: 60, popular: false },
        { name: "Jenkins Interview Questions", level: "Advanced", questions: 75, popular: true },
        { name: "Microservices Interview Questions", level: "Advanced", questions: 130, popular: true }
      ]
    },
    {
      category: "Python Frameworks",
      topics: [
        { name: "Django Interview Questions", level: "Intermediate", questions: 105, popular: true },
        { name: "Pandas Interview Questions", level: "Intermediate", questions: 90, popular: true },
        { name: "Python Coding Interview Questions", level: "All Levels", questions: 160, popular: true },
        { name: "Python Interview Questions for Experienced", level: "Advanced", questions: 140, popular: true }
      ]
    },
    {
      category: "Web Development",
      topics: [
        { name: "HTML Interview Questions", level: "Beginner", questions: 100, popular: true },
        { name: "CSS Interview Questions", level: "Beginner", questions: 95, popular: true },
        { name: "JavaScript Interview Questions", level: "All Levels", questions: 170, popular: true },
        { name: "jQuery Interview Questions", level: "Intermediate", questions: 80, popular: false },
        { name: "AJAX Interview Questions", level: "Intermediate", questions: 65, popular: false },
        { name: "React Interview Questions", level: "Advanced", questions: 145, popular: true },
        { name: "Angular Interview Questions", level: "Advanced", questions: 135, popular: true },
        { name: "Node.js Interview Questions", level: "Advanced", questions: 120, popular: true },
        { name: "Express.js Interview Questions", level: "Intermediate", questions: 85, popular: false },
        { name: "Front-End Developer Interview Questions", level: "All Levels", questions: 190, popular: true }
      ]
    },
    {
      category: "Database",
      topics: [
        { name: "DBMS Interview Questions", level: "Intermediate", questions: 130, popular: true },
        { name: "SQL Interview Questions", level: "All Levels", questions: 155, popular: true },
        { name: "PL/SQL Interview Questions", level: "Advanced", questions: 95, popular: false },
        { name: "MySQL Interview Questions", level: "Intermediate", questions: 110, popular: true },
        { name: "MongoDB Interview Questions", level: "Advanced", questions: 100, popular: true },
        { name: "Redis Interview Questions", level: "Advanced", questions: 75, popular: false },
        { name: "Oracle Interview Questions", level: "Advanced", questions: 120, popular: false }
      ]
    },
    {
      category: "Core CS (B.Tech / MCA)",
      topics: [
        { name: "Operating System Interview Questions", level: "Intermediate", questions: 125, popular: true },
        { name: "OOPs Interview Questions", level: "Beginner", questions: 105, popular: true },
        { name: "DSA Interview Questions", level: "All Levels", questions: 180, popular: true },
        { name: "Computer Networks Interview Questions", level: "Intermediate", questions: 115, popular: true }
      ]
    },
    {
      category: "Data, Cloud & Tools",
      topics: [
        { name: "Power BI Interview Questions", level: "Intermediate", questions: 85, popular: true },
        { name: "Excel Interview Questions", level: "Beginner", questions: 95, popular: true },
        { name: "Machine Learning Interview Questions", level: "Advanced", questions: 140, popular: true },
        { name: "AWS Interview Questions", level: "Advanced", questions: 130, popular: true }
      ]
    },
    {
      category: "Software Testing",
      topics: [
        { name: "Manual Testing Interview Questions", level: "Beginner", questions: 110, popular: true },
        { name: "Selenium Interview Questions", level: "Intermediate", questions: 125, popular: true },
        { name: "API Testing Interview Questions", level: "Intermediate", questions: 90, popular: true },
        { name: "ETL Testing Interview Questions", level: "Advanced", questions: 80, popular: false },
        { name: "Mobile Testing Interview Questions", level: "Intermediate", questions: 75, popular: false }
      ]
    },
    {
      category: "MCQs",
      topics: [
        { name: "Python MCQs", level: "All Levels", questions: 200, popular: true },
        { name: "Java MCQs", level: "All Levels", questions: 220, popular: true },
        { name: "PHP MCQs", level: "Intermediate", questions: 150, popular: false },
        { name: "C Programming MCQs", level: "Beginner", questions: 180, popular: true },
        { name: "C++ MCQs", level: "Intermediate", questions: 170, popular: false },
        { name: "SQL MCQs", level: "All Levels", questions: 160, popular: true },
        { name: "DBMS MCQs", level: "Intermediate", questions: 140, popular: true },
        { name: "Data Structure MCQs", level: "Intermediate", questions: 190, popular: true },
        { name: "Software Engineering MCQs", level: "Intermediate", questions: 130, popular: false },
        { name: "Artificial Intelligence MCQs", level: "Advanced", questions: 145, popular: true }
      ]
    }
  ];

  const filteredTopics = interviewTopics
    .filter(section => selectedCategory === "All" || section.category === selectedCategory)
    .map(section => ({
      ...section,
      topics: section.topics.filter(topic =>
        topic.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }))
    .filter(section => section.topics.length > 0);

  const stats = [
    { label: "Interview Topics", value: "50+", icon: BookOpen },
    { label: "Total Questions", value: "5000+", icon: FileQuestion },
    { label: "Students Helped", value: "100K+", icon: Users },
    { label: "Success Rate", value: "92%", icon: TrendingUp }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-700 border-green-300";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Advanced":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-blue-100 text-blue-700 border-blue-300";
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f1f1]">


      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 bg-gradient-to-br from-[#04AA6D]/10 to-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Interview <span className="text-[#04AA6D]">Preparation</span>
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
              Master your technical interviews with our comprehensive collection of interview questions 
              across all major technologies, frameworks, and concepts.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search interview topics (e.g., React, Python, SQL...)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-lg border-2 border-gray-300 focus:border-[#04AA6D] focus:outline-none text-gray-900 bg-white shadow-sm"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <stat.icon className="w-6 h-6 text-[#04AA6D] mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-gray-700" />
              <h2 className="text-xl font-bold text-gray-900">Filter by Category</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                    selectedCategory === cat.name
                      ? 'bg-[#04AA6D] text-white border-[#04AA6D]'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-[#04AA6D]'
                  }`}
                >
                  <cat.icon className="w-4 h-4" />
                  <span className="font-medium">{cat.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    selectedCategory === cat.name
                      ? 'bg-white/20'
                      : 'bg-gray-200'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Interview Topics Grid */}
          {filteredTopics.length > 0 ? (
            <div className="space-y-12">
              {filteredTopics.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                      <span className="w-2 h-8 bg-[#04AA6D] mr-3 rounded"></span>
                      {section.category}
                    </h2>
                    <p className="text-gray-600 ml-5">
                      {section.topics.length} topics available
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {section.topics.map((topic, topicIndex) => (
                      <div
                        key={topicIndex}
                        className="bg-white rounded-lg border-2 border-gray-200 hover:border-[#04AA6D] transition-all duration-300 hover:shadow-lg group cursor-pointer overflow-hidden"
                      >
                        <div className="p-5">
                          {/* Topic Header */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              {topic.popular && (
                                <div className="inline-flex items-center gap-1 bg-[#04AA6D]/10 text-[#04AA6D] text-xs font-bold px-2 py-1 rounded mb-2">
                                  <Star className="w-3 h-3 fill-[#04AA6D]" />
                                  Popular
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Topic Name */}
                          <h3 className="text-base font-bold text-gray-900 mb-3 group-hover:text-[#04AA6D] transition-colors line-clamp-2">
                            {topic.name}
                          </h3>

                          {/* Topic Info */}
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Difficulty:</span>
                              <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getLevelColor(topic.level)}`}>
                                {topic.level}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">Questions:</span>
                              <span className="text-sm font-bold text-gray-900">{topic.questions}+</span>
                            </div>
                          </div>

                          {/* Action Button */}
                          <Button className="w-full bg-[#04AA6D] hover:bg-[#059862] text-white border-0 group/btn">
                            Start Practicing
                            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </div>

                        {/* Bottom Accent */}
                        <div className="h-1 bg-gradient-to-r from-[#04AA6D] to-[#059862] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <FileQuestion className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No topics found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-[#04AA6D]/10 to-white">
        <div className="container mx-auto max-w-4xl text-center">
          <Award className="w-16 h-16 text-[#04AA6D] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Ready to Ace Your Interview?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of successful candidates who prepared with our comprehensive 
            interview question collections. Start practicing today!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-[#04AA6D] hover:bg-[#059862] text-white border-0 text-lg group">
              <BookOpen className="w-5 h-5 mr-2" />
              Browse All Topics
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg border-2 border-gray-300 hover:border-[#04AA6D] bg-white">
              <FileQuestion className="w-5 h-5 mr-2" />
              Practice MCQs
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Choose Our Interview Prep?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#04AA6D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-[#04AA6D]" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Comprehensive Coverage</h3>
              <p className="text-gray-600">
                50+ topics covering all major technologies and frameworks used in the industry
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#04AA6D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-[#04AA6D]" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Regularly Updated</h3>
              <p className="text-gray-600">
                Questions updated regularly to match current industry trends and requirements
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#04AA6D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-[#04AA6D]" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Proven Success</h3>
              <p className="text-gray-600">
                92% success rate with students landing jobs at top tech companies
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer/>

    </div>
  );
};

export default InterviewTopicsPage;