import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    umpires,
    manOfTheMatch,
    firstInnings,
    secondInnings,
  } = matchDetails

  return (
    <div className="latest-match">
      <div className="latest-match-left">
        <p className="title-team">{competingTeam}</p>
        <p className="date-team">{date}</p>
        <p className="venu-team">{venue}</p>
        <p className="result-team">{result}</p>
      </div>

      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="competing-logo"
      />

      <div className="latest-match-right">
        <p className="match-right-para">First Innings</p>
        <p>{firstInnings}</p>
        <p className="match-right-para">Second Innings</p>
        <p>{secondInnings}</p>
        <p className="match-right-para">Man Of The Match</p>
        <p>{manOfTheMatch}</p>
        <p className="match-right-para">Umpires</p>
        <p>{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
