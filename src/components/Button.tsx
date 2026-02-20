
function Button() {
    return (
        <div className="flex flex-col items-center text-gray-800">
            <div className="flex flex-col items-center font-bold text-4xl md:text-6xl sm:text-5xl ">
                <p>Train your app</p>
                <p>with Lobe</p>
            </div>
            <button className="md:block text-xl lg:text-3xl md:text-2xl bg-[#04ddb2] rounded-3xl p-3 px-6 font-bold cursor-pointer hover:bg-[#1ea389] transition-all duration-500 text-white mt-10 sm:mt-5">Download</button>
        </div>
    )
}

export default Button