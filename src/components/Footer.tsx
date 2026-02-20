import { MessageCircleCodeIcon, Twitter, Youtube } from "lucide-react"
import Image from "next/image"


function Footer() {
    return (
        <footer className="flex flex-col items-center mb-10 w-full px-4">
            <hr className="text-gray-800 mt-15 w-full max-w-7xl mx-auto" />

            <div className="grid grid-cols-2 place-items-center gap-2 lg:flex lg:justify-between max-w-6xl w-full text-gray-700 mt-6">
                <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-xl mb-2">
                        <p className="font-bold text-gray-700">lobe</p>
                        <Image src="/pop.png" alt="image" height={32} width={32} />
                    </div>
                    <p>A product by Microsoft.</p>
                    <p>All rights reserved.</p>
                    <p>© Microsoft 2021</p>
                </div>
                <div className="flex flex-col">
                    <p className="font-bold mb-2">About</p>
                    <p>Download</p>
                    <p>Overview</p>
                    <p>Examples</p>
                    <p>Blog</p>
                </div>
                <div className="flex flex-col">
                    <p className="font-bold mb-2">General</p>
                    <p>Notice</p>
                    <p>Lisence</p>
                    <p>Press Inquiry</p>
                    <p>Press Images</p>
                </div>
                <div className="flex flex-col">
                    <p className="font-bold mb-2">Resources</p>
                    <p>Help</p>
                    <p>Tour</p>
                    <p>Contact</p>
                    <p>Privacy</p>
                </div>
                <div className="col-span-full flex justify-between w-full max-w-50 ">
                    <MessageCircleCodeIcon size={30} />
                    <Twitter size={30} />
                    <Youtube size={30} />
                </div>
            </div>
        </footer>
    )
}

export default Footer