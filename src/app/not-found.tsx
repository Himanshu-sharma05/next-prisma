import {Geist} from 'next/font/google'
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const error = () => {
  return (

    <div className={"mt-50 w-screen h-screen text-center text-5xl font-semibold text-gray-800 " + geistSans.className}>
      404-Page not Found
    </div>
  )
}
export default error