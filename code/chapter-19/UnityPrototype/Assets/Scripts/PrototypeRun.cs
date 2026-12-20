using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.InputSystem;

[DefaultExecutionOrder(100)]
public sealed class PrototypeRun : MonoBehaviour
{
    [SerializeField] private PrototypePlayer player;
    [SerializeField] private GameObject[] pickups = new GameObject[3];
    [SerializeField] private Transform goal;
    [SerializeField, Min(0.1f)] private float pickupRadius = 0.85f;
    [SerializeField, Min(0.1f)] private float goalRadius = 1.25f;

    private CollectionRules rules;
    private bool reloading;
    private bool wasAtGoal;
    private string status;

    private void Awake()
    {
        if (player == null || goal == null || !PickupsAreValid())
        {
            Debug.LogError("Assign Player, Goal and three distinct Pickup objects.", this);
            enabled = false;
            return;
        }

        rules = new CollectionRules(pickups.Length);
        status = "Collect 3 batteries, then enter the goal.";
    }

    private bool PickupsAreValid()
    {
        if (pickups == null || pickups.Length != 3) return false;
        for (int i = 0; i < pickups.Length; i++)
        {
            if (pickups[i] == null) return false;
            for (int j = 0; j < i; j++)
                if (pickups[i] == pickups[j]) return false;
        }
        return true;
    }

    private void Update()
    {
        if (reloading) return;
        if (Keyboard.current?.rKey.wasPressedThisFrame == true)
        {
            Restart();
            return;
        }
        if (rules.Won) return;

        Vector3 point = player.transform.position;
        for (int i = 0; i < pickups.Length; i++)
        {
            GameObject pickup = pickups[i];
            if (pickup.activeSelf && Near(point, pickup.transform.position, pickupRadius)
                && rules.TryCollect(i))
            {
                pickup.SetActive(false);
                status = rules.GoalUnlocked ? "Goal open. Enter the blue pad."
                    : "Battery collected. Keep searching.";
            }
        }

        bool atGoal = Near(point, goal.position, goalRadius);
        if (atGoal && !wasAtGoal)
        {
            if (rules.TryFinish())
            {
                status = "YOU WIN! Press R to restart.";
                player.SetMovementEnabled(false);
            }
            else
            {
                status = "Goal locked. Collect all 3 batteries.";
            }
        }
        wasAtGoal = atGoal;
    }

    private static bool Near(Vector3 a, Vector3 b, float radius)
    {
        float x = a.x - b.x;
        float z = a.z - b.z;
        return x * x + z * z <= radius * radius;
    }

    private void Restart()
    {
        Scene scene = SceneManager.GetActiveScene();
        if (scene.buildIndex < 0)
        {
            status = "Add this scene to the active Build Profile before restarting.";
            return;
        }
        reloading = true;
        SceneManager.LoadSceneAsync(scene.buildIndex, LoadSceneMode.Single);
    }

    private void OnGUI()
    {
        if (rules == null) return;
        float width = Mathf.Min(Screen.width - 16f, 460f);
        GUILayout.BeginArea(new Rect(8f, 8f, width, 110f), GUI.skin.box);
        GUILayout.Label($"Score: {rules.Score} / {rules.Target}");
        GUILayout.Label(status);
        GUILayout.Label("WASD / Arrows: Move    R: Restart");
        GUILayout.EndArea();
    }
}
