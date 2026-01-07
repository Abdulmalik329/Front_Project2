import { NavLink } from 'react-router-dom';

const mainBlog = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E3A]">
          Our blog.
        </h2>
        <NavLink
          className="text-[#359740] hover:text-[#2E7D32] transition text-sm font-medium border rounded border-gray-400 w-[140px] h-[51px] flex items-center justify-center"
          to="/blog"
        >
          Go to our blog
        </NavLink>
      </div>
    </div>
  );
}

export default mainBlog
