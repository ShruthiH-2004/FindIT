import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEAECA] to-[#94BBE9] font-sans text-gray-900 pb-0 flex flex-col items-center">
      {/* Navbar with glassmorphism */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/40 border-b border-white/30 shadow-sm">
        <nav className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
          <div className="text-2xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm">
            FindIt
          </div>
          <div className="flex gap-6 text-base font-semibold text-gray-800">
            <a href="#home" className="hover:text-pink-700 hover:scale-105 transition-all duration-300">Home</a>
            <a href="#about" className="hover:text-pink-700 hover:scale-105 transition-all duration-300">About</a>
            <a href="#contact" className="hover:text-pink-700 hover:scale-105 transition-all duration-300">Contact us</a>
          </div>
        </nav>
      </header>

      <main className="max-w-[1400px] w-full px-4 sm:px-6 mt-10 mb-16 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        
        {/* Recipe 1 */}
        <section className="group relative bg-white/50 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          {/* Decorative background blurs inside card */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-pink-300/60 transition-colors duration-500"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-blue-300/60 transition-colors duration-500"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-6 h-full items-center">
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 text-pink-700 text-shadow">Kalakand</h2>
              
              <div className="mb-3">
                <h3 className="text-lg font-bold mb-1 text-gray-900">Ingredients:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-800 text-sm ml-1 font-medium">
                  <li>Milk</li>
                  <li>Lemon / Vinegar</li>
                  <li>Sugar</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-1 text-gray-900">Procedure:</h3>
                <p className="text-gray-800 leading-snug text-sm font-medium text-justify">
                  In a pan, bring the milk to a boil on medium heat, stirring continuously to prevent burning.
                  Continue boiling and stirring until the milk reduces to about half or one-third of its original quantity.
                  Add the lemon juice or vinegar to the reduced milk. Stir well. The milk will begin to curdle and turn grainy.
                  Add the sugar. Cook until the mixture leaves the sides of the pan and has a thick consistency. 
                  The kova will thicken further as it cools. And now it is ready to serve...
                </p>
              </div>
            </div>
            
            <div className="w-full sm:w-auto flex items-center justify-center shrink-0">
              <div className="relative w-28 sm:w-40 sm:h-40 xl:w-48 xl:h-42 aspect-square sm:aspect-auto rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-500 border-4 border-white/80">
                <Image 
                  src="/kalakand.jpg" 
                  alt="Kalakand Recipe Image" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Recipe 2 */}
        <section className="group relative bg-white/50 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-48 h-48 bg-blue-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-blue-300/60 transition-colors duration-500"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-pink-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-pink-300/60 transition-colors duration-500"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-6 h-full items-center">
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 text-indigo-700 text-shadow">Mysore Pak</h2>
              
              <div className="mb-3">
                <h3 className="text-lg font-bold mb-1 text-gray-900">Ingredients:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-800 text-sm ml-1 font-medium">
                  <li>Gram-Flour</li>
                  <li>Ghee</li>
                  <li>Sugar</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-1 text-gray-900">Procedure:</h3>
                <p className="text-gray-800 leading-snug text-sm font-medium text-justify">
                  Sieve 1 cup besan and mix it with 1/4 cup of the melted ghee to form a smooth paste, ensuring no lumps. 
                  Grease a tin with ghee. In a pan, mix 1 cup sugar and 1/2 cup water. Boil until it reaches a one-string consistency. 
                  Turn heat to low. Add the besan-ghee mixture to the sugar syrup, stirring continuously to prevent lumps. 
                  Add the remaining 3/4 cup ghee, a ladleful at a time, stirring constantly until each batch is absorbed. 
                  Quickly pour the mixture into the greased tin. Let it cool for 5 minutes, then cut into squares. 
                </p>
              </div>
            </div>
            
            <div className="w-full sm:w-auto flex items-center justify-center shrink-0">
{/* <div className="relative w-full sm:w-40 sm:h-40 xl:w-48 xl:h-42 aspect-square sm:aspect-auto rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-500 border-4 border-white/80"></div> */}
<div className="relative w-46 sm:w-40 sm:h-50 xl:w-48 xl:h-48  spect-square sm:aspect-auto rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-500 border-4 border-white/80">
                <Image 
                  src="/mysore pak.jpg" 
                  alt="Mysore Pak Recipe Image" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Recipe 3 */}
        <section className="group relative bg-white/50 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-pink-300/60 transition-colors duration-500"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-blue-300/60 transition-colors duration-500"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-6 h-full items-center">
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 text-pink-700 text-shadow">Kalakand</h2>
              
              <div className="mb-3">
                <h3 className="text-lg font-bold mb-1 text-gray-900">Ingredients:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-800 text-sm ml-1 font-medium">
                  <li>Milk</li>
                  <li>Lemon / Vinegar</li>
                  <li>Sugar</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-1 text-gray-900">Procedure:</h3>
                <p className="text-gray-800 leading-snug text-sm font-medium text-justify">
                  In a pan, bring the milk to a boil on medium heat, stirring continuously to prevent burning.
                  Continue boiling and stirring until the milk reduces to about half or one-third of its original quantity.
                  Add the lemon juice or vinegar to the reduced milk. Stir well. The milk will begin to curdle and turn grainy.
                  Add the sugar. Cook until the mixture leaves the sides of the pan and has a thick consistency. 
                  The kova will thicken further as it cools. And now it is ready to serve...
                </p>
              </div>
            </div>
            
            <div className="w-full sm:w-auto flex items-center justify-center shrink-0">
              <div className="relative w-28 sm:w-40 sm:h-40 xl:w-48 xl:h-48 aspect-square sm:aspect-auto rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-500 border-4 border-white/80">
                <Image 
                  src="/kalakand.jpg" 
                  alt="Kalakand Recipe Image" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Recipe 4 */}
        <section className="group relative bg-white/50 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-pink-300/60 transition-colors duration-500"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-blue-300/60 transition-colors duration-500"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-6 h-full items-center">
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 text-pink-700 text-shadow">Kalakand</h2>
              
              <div className="mb-3">
                <h3 className="text-lg font-bold mb-1 text-gray-900">Ingredients:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-800 text-sm ml-1 font-medium">
                  <li>Milk</li>
                  <li>Lemon / Vinegar</li>
                  <li>Sugar</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-1 text-gray-900">Procedure:</h3>
                <p className="text-gray-800 leading-snug text-sm font-medium text-justify">
                  In a pan, bring the milk to a boil on medium heat, stirring continuously to prevent burning.
                  Continue boiling and stirring until the milk reduces to about half or one-third of its original quantity.
                  Add the lemon juice or vinegar to the reduced milk. Stir well. The milk will begin to curdle and turn grainy.
                  Add the sugar. Cook until the mixture leaves the sides of the pan and has a thick consistency. 
                  The kova will thicken further as it cools. And now it is ready to serve...
                </p>
              </div>
            </div>
            
            <div className="w-full sm:w-auto flex items-center justify-center shrink-0">
              <div className="relative w-28 sm:w-40 sm:h-40 xl:w-48 xl:h-48 aspect-square sm:aspect-auto rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-500 border-4 border-white/80">
                <Image 
                  src="/kalakand.jpg" 
                  alt="Kalakand Recipe Image" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Recipe 5 */}
        <section className="group relative bg-white/50 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-pink-300/60 transition-colors duration-500"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-blue-300/60 transition-colors duration-500"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-6 h-full items-center">
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 text-pink-700 text-shadow">Kalakand</h2>
              
              <div className="mb-3">
                <h3 className="text-lg font-bold mb-1 text-gray-900">Ingredients:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-800 text-sm ml-1 font-medium">
                  <li>Milk</li>
                  <li>Lemon / Vinegar</li>
                  <li>Sugar</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-1 text-gray-900">Procedure:</h3>
                <p className="text-gray-800 leading-snug text-sm font-medium text-justify">
                  In a pan, bring the milk to a boil on medium heat, stirring continuously to prevent burning.
                  Continue boiling and stirring until the milk reduces to about half or one-third of its original quantity.
                  Add the lemon juice or vinegar to the reduced milk. Stir well. The milk will begin to curdle and turn grainy.
                  Add the sugar. Cook until the mixture leaves the sides of the pan and has a thick consistency. 
                  The kova will thicken further as it cools. And now it is ready to serve...
                </p>
              </div>
            </div>
            
            <div className="w-full sm:w-auto flex items-center justify-center shrink-0">
              <div className="relative w-28 sm:w-40 sm:h-40 xl:w-48 xl:h-48 aspect-square sm:aspect-auto rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-500 border-4 border-white/80">
                <Image 
                  src="/kalakand.jpg" 
                  alt="Kalakand Recipe Image" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Recipe 6 */}
        <section className="group relative bg-white/50 backdrop-blur-xl border border-white/50 rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-pink-300/60 transition-colors duration-500"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300/40 rounded-full mix-blend-multiply filter blur-3xl group-hover:bg-blue-300/60 transition-colors duration-500"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-6 h-full items-center">
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 text-pink-700 text-shadow">Kalakand</h2>
              
              <div className="mb-3">
                <h3 className="text-lg font-bold mb-1 text-gray-900">Ingredients:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-800 text-sm ml-1 font-medium">
                  <li>Milk</li>
                  <li>Lemon / Vinegar</li>
                  <li>Sugar</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-bold mb-1 text-gray-900">Procedure:</h3>
                <p className="text-gray-800 leading-snug text-sm font-medium text-justify">
                  In a pan, bring the milk to a boil on medium heat, stirring continuously to prevent burning.
                  Continue boiling and stirring until the milk reduces to about half or one-third of its original quantity.
                  Add the lemon juice or vinegar to the reduced milk. Stir well. The milk will begin to curdle and turn grainy.
                  Add the sugar. Cook until the mixture leaves the sides of the pan and has a thick consistency. 
                  The kova will thicken further as it cools. And now it is ready to serve...
                </p>
              </div>
            </div>
            
            <div className="w-full sm:w-auto flex items-center justify-center shrink-0">
              <div className="relative w-28 sm:w-40 sm:h-40 xl:w-48 xl:h-48 aspect-square sm:aspect-auto rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-500 border-4 border-white/80">
                <Image 
                  src="/kalakand.jpg" 
                  alt="Kalakand Recipe Image" 
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full mt-auto py-6 border-t border-white/40 bg-white/30 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 text-center text-gray-900 font-bold tracking-wide text-sm">
          <p>Made with &hearts; Copyright &copy; All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
