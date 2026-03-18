
import Usefetch from './Usefetch';

export const Github = () => {

  const {data,loading,error} = Usefetch(`https://api.github.com/users/mchamoudadev`)


    if (loading) return <h2>Loading...</h2>;


    if (error) return <h2>Error: {error}</h2>;

    return (
        <div>
            <h1>{data?.name}</h1>
            <img
                src={data?.avatar_url}
                alt={data?.login}
                width="150"
                style={{ borderRadius: "50%" }}
            />
            <p>Followers: {data?.followers}</p>
            <p>Public Repos: {data?.public_repos}</p>
        </div>
    );
};