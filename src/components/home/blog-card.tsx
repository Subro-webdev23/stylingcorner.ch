interface BlogCardProps {
  date: string
  imageUrl: string
  content: string
  onClick: () => void
}

const BlogCard = ({ date, imageUrl, content, onClick }: BlogCardProps) => {
  return (
    <div
      onClick={onClick}
      className="w-80 bg-white rounded-xl shadow-md cursor-pointer overflow-hidden p-5"
    >
      {/* Image Section */}
      <img
        src={imageUrl}
        alt="Blog"
        className="w-full h-52 object-cover rounded-t-xl"
      />

      {/* Date */}
      <div className="px-4 mt-4">
        <span className="inline-block text-[#6E00B7] text-sm border border-[#6E00B7] rounded-full px-3 py-1 font-semibold">
          {date}
        </span>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        <p className="text-gray-700 text-sm text-left">{content}</p>
      </div>
    </div>
  )
}

export default BlogCard
