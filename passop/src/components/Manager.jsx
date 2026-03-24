import { useRef, useState, useEffect } from "react";

const Manager = () => {
  const ref = useRef();

  const passwordRef = useRef();

  const [form, setform] = useState({ site: "", username: "", password: "" });

  const [passwordArray, setPasswordArray] = useState([]);

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard");
    } catch {
      alert("Unable to copy");
    }
  };

  useEffect(() => {
    const passwords = localStorage.getItem("passwords");
    const legacyPasswords = localStorage.getItem("password");
    const storedPasswords = passwords || legacyPasswords;

    if (storedPasswords) {
      const parsedPasswords = JSON.parse(storedPasswords);
      setPasswordArray(parsedPasswords);

      if (!passwords && legacyPasswords) {
        localStorage.setItem("passwords", JSON.stringify(parsedPasswords));
      }
    }
  }, []);

  const showPassword = () => {
    if (passwordRef.current.type === "password") {
      passwordRef.current.type = "text";
      ref.current.src = "/eyecross.png";
    } else {
      passwordRef.current.type = "password";
      ref.current.src = "/eye.png";
    }
  };

  const normalizeUrl = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  };

  const savePassword = () => {
    if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
      alert("Please fill all fields");
      return;
    }

    const normalizedForm = {
      ...form,
      site: normalizeUrl(form.site),
      username: form.username.trim(),
      password: form.password.trim(),
    };

    const updatedPasswords = [...passwordArray, normalizedForm];
    setPasswordArray(updatedPasswords);
    localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
    setform({ site: "", username: "", password: "" });
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div>
      </div>

      <div className="mycontainer">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-500"> &lt;</span>
          <span>Pass</span>
          <span className="text-green-500">OP/&gt;</span>
        </h1>

        <p className="text-green-900 text-lg text-center">
          Your own Password Manager
        </p>

        <div className="text-black flex flex-col p-4 gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            className="rounded-full border border-green-500 w-full p-4 py-1"
            type="text"
            name="site"
            placeholder="Enter Website Url"
          />

          <div className="flex w-full gap-8 justify-between">
            <input
              value={form.username}
              onChange={handleChange}
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
              placeholder="Enter Username"
            />

            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                className="rounded-full border border-green-500 w-full p-4 py-1"
                type="password"
                name="password"
                placeholder="Enter Password"
              />
              <span
                className="absolute right-[3px] top-[4px] cursor-pointer "
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="p-1 "
                  width={27}
                  src="/eye.png"
                  alt="eye"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="flex justify-center items-center bg-green-400
     rounded-full px-4 py-2 w-fit hover:bg-gray-300 gap-2 border-2 border-green-900 "
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Add Password
          </button>
        </div>

        <div className="passwords">
          <h2 className="font-bold text-2xl py-4"> Your Password </h2>

          {passwordArray.length === 0 && <div> No Password to show </div>}

          {passwordArray.length !== 0 && (
            <table className="table-auto w-full overflow-hidden rounded-md ">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="py-2">Site</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Password</th>
                </tr>
              </thead>
              <tbody className="bg-green-100">
                {passwordArray.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td className="py-2 border flex items-center justify-center border-white text-center ">
                       <div className="flex items-center justify-center">
                        <a href={item.site} target="_blank" rel="noreferrer">
                          {" "}
                         <span> {item.site}</span>
                        </a>
                        <div
                          className="lordiconcopy size-7 cursor-pointer "
                          onClick={() => copyText(item.site)}
                        >
                          <lord-icon
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "3px",
                              paddingLeft: "3px",
                            }}
                            src="https://cdn.lordicon.com/xuoapdes.json"
                            trigger="hover"
                          ></lord-icon>
                        </div>
                        </div>
                      </td>
                      <td className="py-2 border border-white text-center">
                         <div className="flex items-center justify-center">
                      <span>{item.username}</span>  

                        <div
                          className="lordiconcopy size-7 cursor-pointer "
                          onClick={() => copyText(item.username)}
                        >
                          <lord-icon
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "3px",
                              paddingLeft: "3px",
                            }}
                            src="https://cdn.lordicon.com/xuoapdes.json"
                            trigger="hover"
                          ></lord-icon>
                        </div>
                        </div>
                      </td>
                      <td className="py-2 border border-white text-center">
                      <span>{item.password}</span>  

                        <div
                          className="lordiconcopy size-7 cursor-pointer "
                          onClick={() => copyText(item.password)}
                        >
                           <div className="flex items-center justify-center">
                          <lord-icon
                            style={{
                              width: "25px",
                              height: "25px",
                              paddingTop: "3px",
                              paddingLeft: "3px",
                            }}
                            src="https://cdn.lordicon.com/xuoapdes.json"
                            trigger="hover"
                          ></lord-icon>
                        </div>
                         </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
