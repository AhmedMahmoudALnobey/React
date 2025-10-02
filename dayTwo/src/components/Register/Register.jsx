import { useState } from "react";

function Register() {
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (user.name === "" || user.name.length < 2) {
      return setErrors({
        ...errors,
        name: "Name is required and should be at least 2 characters long",
      });
    } else if (user.username === "" || user.username.includes(" ")) {
      setErrors({
        ...errors,
        username: "Username is required and should not contain spaces",
      });
    } else if (user.email === "" || !user.email.includes("@")) {
      setErrors({
        ...errors,
        email: "Email is required and should be a valid email address",
      });
    } else if (
      user.password === "" ||
      !user.password.match(/^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/)
    ) {
      setErrors({
        ...errors,
        password:
          "Password is required and must be at least 8 characters long with one letter and one number",
      });
    } else if (user.password_confirmation !== user.password) {
      setErrors({
        ...errors,
        password_confirmation: "Passwords do not match",
      });
    } else {
      console.log(user);
      alert("Registration successful!");
      setErrors({
        name: "",
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
      });
      setUser({
        name: "",
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
      });
    }
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <img
            className="mx-auto h-12 w-auto"
            src="https://imgs.search.brave.com/E7IaTdaHbLG3yvRmGd5L2o0q-QWGsR2IF-o61mXcsRg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQ4/OTQ0MDM4Ni9waG90/by9sZXR0ZXItYS1t/YWRlLW9mLWxlYXZl/cy1vbi1hLWdyZWVu/LWJhY2tncm91bmQu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PWRWRlBJakNsYzVl/YjZmU2xCSy15SWhS/cERueHBxWmxkalJn/WTh5VnZMWG89" 
            alt="Register Logo"
          />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            signup Form
          </h2>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-6 shadow-lg rounded-lg sm:px-10 border border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  id="name"
                  name="name"
                  placeholder="name"
                  type="text"
                  required
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                {errors.name && (
                  <p className="mt-2 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

             
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <div className="mt-1 flex rounded-md shadow-sm">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm">
                    @
                  </span>
                  <input
                    value={user.username}
                    onChange={(e) =>
                      setUser({ ...user, username: e.target.value })
                    }
                    id="username"
                    name="username"
                    placeholder="ahmed EL"
                    type="text"
                    required
                    className="flex-1 block w-full px-4 py-2 border border-gray-300 rounded-r-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
                {errors.username && (
                  <p className="mt-2 text-sm text-red-600">{errors.username}</p>
                )}
              </div>

            
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  value={user.email}
                  onChange={(e) =>
                    setUser({ ...user, email: e.target.value })
                  }
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                  required
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  value={user.password}
                  onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                  }
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                {errors.password && (
                  <p className="mt-2 text-sm text-red-600">{errors.password}</p>
                )}
              </div>

             
              <div>
                <label
                  htmlFor="password_confirmation"
                  className="block text-sm font-medium text-gray-700"
                >
                  Confirm Password
                </label>
                <input
                  value={user.password_confirmation}
                  onChange={(e) =>
                    setUser({ ...user, password_confirmation: e.target.value })
                  }
                  id="password_confirmation"
                  name="password_confirmation"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                {errors.password_confirmation && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.password_confirmation}
                  </p>
                )}
              </div>

              
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;