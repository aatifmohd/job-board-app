
export default function SignInPage(){
    return(
        <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
            <div  className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg mx-4">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to the JobBoard</h2>
                    <p className="text-gray-600">Sign in to post jobs or apply for opportunities</p>
                </div>
                <div className="mt-8">
                    <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200">
                    <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="currentColor"
  className="h-6 w-6"
>
  <path d="M12 .5C5.648.5.5 5.648.5 12a11.5 11.5 0 0 0 7.863 10.91c.575.106.787-.25.787-.556 0-.275-.01-1.004-.016-1.97-3.2.696-3.877-1.543-3.877-1.543-.524-1.332-1.28-1.687-1.28-1.687-1.046-.716.08-.702.08-.702 1.156.082 1.765 1.188 1.765 1.188 1.028 1.762 2.697 1.253 3.354.958.104-.745.402-1.253.731-1.541-2.554-.291-5.238-1.277-5.238-5.685 0-1.256.449-2.284 1.184-3.089-.119-.29-.513-1.462.112-3.048 0 0 .966-.309 3.167 1.18a10.99 10.99 0 0 1 5.766 0c2.2-1.489 3.166-1.18 3.166-1.18.626 1.586.232 2.758.114 3.048.737.805 1.183 1.833 1.183 3.09 0 4.419-2.688 5.39-5.25 5.676.413.356.781 1.058.781 2.133 0 1.54-.014 2.781-.014 3.16 0 .309.21.668.793.555A11.5 11.5 0 0 0 23.5 12C23.5 5.648 18.352.5 12 .5Z" />
</svg>
<span className="text base font-medium">Continue with Github</span>
                    </button>
                </div>
                <div className="mt-6 text-center text-sm text-gray-500">
                    By signing in , you agree to our {" "}
                    <a href="#" className="text-indigo-600 hover:text-indigo-500">Terms of Service</a>{" "}
                    and {" "}
                    <a href="#" className="text-indigo-600 hover:text-indigo-500">
                        Privacy Policy
                    </a>
                </div>
            </div>
        </div>
    )
}