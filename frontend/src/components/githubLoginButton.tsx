
const GITHUB_AUTH_URL = "http://localhost:3000/auth/github"

function GithubLogin(){

    function handleLogin(){
        window.location.href = GITHUB_AUTH_URL;
    }
    
    return <div>
            <button onClick={handleLogin}>
                    Login With Github
            </button>
    </div>
}

export default GithubLogin;