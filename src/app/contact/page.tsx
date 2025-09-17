const Contact: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-16">
      <img
        src="img.jpg"
        alt="Contact"
        className="w-64 h-40 object-cover rounded-xl shadow-md"
      />
      <h1 className="text-4xl font-bold mt-8">Contact Us</h1>
      <p className="mt-4 text-lg text-gray-600">
        Email us at{' '}
        <a href="mailto:info@example.com" className="text-blue-600 underline">
          info@example.com
        </a>
      </p>
    </section>
  )
}

export default Contact
