using System;

internal static class CollectionRulesSmoke
{
    private static void Check(bool condition, string message)
    {
        if (!condition) throw new Exception(message);
    }

    public static void Main()
    {
        var run = new CollectionRules(3);
        Check(run.Score == 0 && !run.GoalUnlocked && !run.Won, "initial");
        Check(!run.TryFinish(), "goal locked initially");
        Check(!run.TryCollect(-1) && !run.TryCollect(3), "invalid IDs");
        Check(run.TryCollect(2), "first pickup");
        Check(!run.TryCollect(2) && run.Score == 1, "duplicate");
        Check(run.TryCollect(0) && !run.TryFinish(), "misses one");
        Check(run.TryCollect(1) && run.Score == 3 && run.GoalUnlocked, "all pickups");
        Check(!run.Won, "collecting is not finishing");
        Check(run.TryFinish() && run.Won, "goal wins");
        Check(!run.TryFinish() && !run.TryCollect(1), "terminal state");
        Check(new CollectionRules(3).Score == 0 && run.Score == 3, "fresh run");
        bool rejected = false;
        try { _ = new CollectionRules(0); }
        catch (ArgumentOutOfRangeException) { rejected = true; }
        Check(rejected, "reject invalid target");
        Console.WriteLine("CollectionRules: 12 assertions passed.");
    }
}
