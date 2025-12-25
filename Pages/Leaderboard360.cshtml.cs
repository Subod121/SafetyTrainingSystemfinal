using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace SafetyTrainingSystem.Pages
{
    public class Leaderboard360Model : PageModel
    {
        // Store leaderboard entries
        public List<LeaderboardEntry> Entries { get; set; } = new List<LeaderboardEntry>();

        public void OnGet(string username, int score)
        {
            // Add the current user to the leaderboard
            if (!string.IsNullOrWhiteSpace(username))
            {
                Entries.Add(new LeaderboardEntry { User = username, Score = score });
            }

            // Load existing leaderboard from TempData, Session, or database if needed
            // For simplicity, we can just keep it per session or per local storage
        }
    }

    public class LeaderboardEntry
    {
        public string User { get; set; } = string.Empty;
        public int Score { get; set; }
    }
}
