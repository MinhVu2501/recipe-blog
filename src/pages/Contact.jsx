function Contact() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Contact</h1>
        <p className="mt-4 text-gray-700">For inquiries, collaborations, or just to say hi—send me a message.</p>
        <div className="mt-6 space-y-2 text-gray-600">
          <p>Instagram: @yourhandle</p>
          <p>YouTube: /yourchannel</p>
          <p>Email: hello@example.com</p>
        </div>
      </div>
      <form className="grid gap-4">
        <input className="border rounded-md px-3 py-2" placeholder="Your name" />
        <input className="border rounded-md px-3 py-2" placeholder="Your email" />
        <textarea className="border rounded-md px-3 py-2" rows={6} placeholder="Your message" />
        <button className="bg-emerald-600 text-white rounded-md px-4 py-2 w-fit">Send</button>
      </form>
    </div>
  )
}

export default Contact

