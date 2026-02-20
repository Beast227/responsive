
function Video() {
  return (
    <div className="flex flex-col items-center py-30 text-gray-600">
        <div className="flex gap-4 md:text-6xl text-5xl font-bold">
            <p className="">Lobe</p>
            <p className="text-[#04ddb2]">Tour</p>
        </div>
        <p className="md:text-2xl text-sm">Build your first machine learning model in ten <br /> minutes. No code or experience required.</p>

        <video
           src="/video.mp4"
           loop
           muted
           controls
           className="md:w-150 lg:w-240  sm:w-100 w-80 h-full object-cover mt-20 rounded-4xl"
        />
    </div>
  )
}

export default Video