// ModelsLeaderboardEntry.cs
namespace SafetyTrainingSystem.Models
{
    public class LeaderboardEntry
    {
        public string User { get; set; } = string.Empty;  // non-nullable default
        public int Score { get; set; }
    }
}
