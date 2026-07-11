import courses from "../data/courses";
import CourseCard from "../components/CourseCard";

const CourseExplorer = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black p-10">
      <h1 className="text-5xl text-white font-bold text-center">Explore Courses</h1>

      <p className="text-gray-400 text-center mt-3">
        Learn new skills from industry experts.
      </p>

      <div className="flex justify-center mt-8">
        <input
          type="text"
          placeholder="Search Courses..."
          className="bg-gray-800 px-5 py-3 rounded-lg w-96 text-white"
        />
      </div>

      <div className="flex justify-center gap-4 mt-6 flex-wrap">
        <button className="bg-blue-600 px-4 py-2 rounded text-white">All</button>

        <button className="bg-gray-800 px-4 py-2 rounded text-white">Design</button>

        <button className="bg-gray-800 px-4 py-2 rounded text-white">Programming</button>

        <button className="bg-gray-800 px-4 py-2 rounded text-white">AI</button>
      </div>

      <div className="grid gap-8 mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default CourseExplorer;
