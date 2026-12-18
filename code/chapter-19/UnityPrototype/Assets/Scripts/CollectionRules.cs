using System;
using System.Collections.Generic;

public sealed class CollectionRules
{
    private readonly HashSet<int> collected = new HashSet<int>();
    public int Target { get; }
    public int Score => collected.Count;
    public bool GoalUnlocked => Score == Target;
    public bool Won { get; private set; }

    public CollectionRules(int target)
    {
        if (target < 1) throw new ArgumentOutOfRangeException(nameof(target));
        Target = target;
    }

    public bool TryCollect(int id)
    {
        if (Won || id < 0 || id >= Target) return false;
        return collected.Add(id);
    }

    public bool TryFinish()
    {
        if (Won || !GoalUnlocked) return false;
        Won = true;
        return true;
    }
}
