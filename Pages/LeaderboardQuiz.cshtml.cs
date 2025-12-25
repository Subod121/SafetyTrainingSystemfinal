using Microsoft.AspNetCore.Mvc.RazorPages;

namespace SafetyTrainingSystem.Pages
{
    public class QuizLeaderboardEntry
    {
        public string User { get; set; } = string.Empty;
        public int Score { get; set; }
    }

    public class LeaderboardQuizModel : PageModel
    {
        public List<QuizLeaderboardEntry> Entries { get; set; } = new List<QuizLeaderboardEntry>();

        public void OnGet(string username, int score)
        {
            if (!string.IsNullOrWhiteSpace(username))
            {
                // Load previous leaderboard from localStorage or database if needed
                Entries.Add(new QuizLeaderboardEntry { User = username, Score = score });

                

                // Sort descending
                Entries = Entries.OrderByDescending(e => e.Score).ToList();
            }
        }
    }
}
