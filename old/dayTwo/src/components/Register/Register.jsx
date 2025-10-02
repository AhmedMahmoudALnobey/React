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
        name: "name is required and should be at least 2 characters long",
      });
    } else if (user.username === "" || user.username.includes(" ")) {
      setErrors({
        ...errors,
        username: "username is required and should not contain spaces",
      });
    } else if (user.email === "" || !user.email.includes("@")) {
      setErrors({
        ...errors,
        email: "email is required and should be a valid email address",
      });
    } else if (
      user.password === "" ||
      !user.password.match(/^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/)
    ) {
      setErrors({
        ...errors,
        password:
          "password is required and should be at least 8 characters long and contain at least one number and character",
      });
    } else if (user.password_confirmation !== user.password) {
      setErrors({
        ...errors,
        password_confirmation: "password confirmation should match password",
      });
    } else {
      console.log(user);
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
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex flex-col items-center">
          <img
            className="mx-auto h-16 w-16 rounded-full shadow-lg border-4 border-blue-300 bg-white"
            src="https://www.svgrepo.com/show/301692/login.svg"
            alt="Workflow"
          />
          <h2 className="mt-6 text-center text-4xl font-extrabold text-blue-800 drop-shadow-lg">
            Create a new account
          </h2>
          <p className="mt-2 text-center text-md text-gray-600 max-w">
            Or
            <a
              href="#"
              className="font-semibold text-pink-600 hover:text-pink-500 focus:outline-none focus:underline transition ease-in-out duration-150 ml-1"
            >
              login to your account
            </a>
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-8 shadow-2xl rounded-3xl border-t-4 border-blue-300">
          <form onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-md font-semibold text-gray-700 mb-1"
              >
                Name
              </label>
              <input
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
                id="name"
                name="name"
                placeholder="username"
                type="text"
                required
                className="block w-full px-4 py-3 border border-blue-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition duration-150 ease-in-out text-lg shadow-sm"
              />
              {errors.name && (
                <div className="flex items-center p-3 my-2 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50">
                  <span className="font-medium mr-2">Error:</span> {errors.name}
                </div>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="username"
                className="block text-md font-semibold text-gray-700 mb-1"
              >
                Username
              </label>
              <div className="flex rounded-xl shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-blue-200 bg-blue-50 text-blue-500 text-lg">
                  ITI.react/
                </span>
                <input
                  value={user.username}
                  onChange={(e) =>
                    setUser({ ...user, username: e.target.value })
                  }
                  id="username"
                  name="username"
                  placeholder="ahmed44"
                  type="text"
                  required
                  className="flex-1 border border-blue-200 form-input pl-3 block w-full rounded-none rounded-r-xl transition duration-150 ease-in-out text-lg"
                />
              </div>
              {errors.username && (
                <div className="flex items-center p-3 my-2 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50">
                  <span className="font-medium mr-2">Error:</span> {errors.username}
                </div>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="email"
                className="block text-md font-semibold text-gray-700 mb-1"
              >
                Email address
              </label>
              <input
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                id="email"
                name="email"
                placeholder="ahmed@email.com"
                type="email"
                required
                className="block w-full px-4 py-3 border border-blue-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition duration-150 ease-in-out text-lg shadow-sm"
              />
              {errors.email && (
                <div className="flex items-center p-3 my-2 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50">
                  <span className="font-medium mr-2">Error:</span> {errors.email}
                </div>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="password"
                className="block text-md font-semibold text-gray-700 mb-1"
              >
                Password
              </label>
              <input
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                id="password"
                name="password"
                type="password"
                required
                className="block w-full px-4 py-3 border border-blue-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition duration-150 ease-in-out text-lg shadow-sm"
              />
              {errors.password && (
                <div className="flex items-center p-3 my-2 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50">
                  <span className="font-medium mr-2">Error:</span> {errors.password}
                </div>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="password_confirmation"
                className="block text-md font-semibold text-gray-700 mb-1"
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
                className="block w-full px-4 py-3 border border-blue-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition duration-150 ease-in-out text-lg shadow-sm"
              />
              {errors.password_confirmation && (
                <div className="flex items-center p-3 my-2 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50">
                  <span className="font-medium mr-2">Error:</span>{" "}
                  {errors.password_confirmation}
                </div>
              )}
            </div>

            <div className="mt-8">
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent text-lg font-bold rounded-xl text-white bg-gradient-to-r from-blue-500 to-pink-500 hover:from-blue-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 shadow-lg transition duration-200"
              >
                Create account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
