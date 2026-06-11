import React, { useState } from "react"
import { useSignInEmailPassword, useSignUpEmailPassword } from "@nhost/react"

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const { signInEmailPassword, isLoading: signingIn, error: loginError } =
    useSignInEmailPassword()

  const { signUpEmailPassword, isLoading: signingUp, error: signupError } =
    useSignUpEmailPassword()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isLogin) {
      await signInEmailPassword(email, password)
    } else {
      await signUpEmailPassword(email, password)
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", textAlign: "center" }}>
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <button type="submit" disabled={signingIn || signingUp}>
          {isLogin ? "Login" : "Sign Up"}
        </button>
      </form>

      {loginError && <p style={{ color: "red" }}>{loginError.message}</p>}
      {signupError && <p style={{ color: "red" }}>{signupError.message}</p>}

      <p>
        {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
        <button type="button" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Sign Up" : "Login"}
        </button>
      </p>
    </div>
  )
}
