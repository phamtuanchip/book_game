using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(Rigidbody2D))]
public sealed class QuaSanRunner2D : MonoBehaviour
{
    private enum RoundState { Playing, Won, Lost }

    [SerializeField] private Transform footProbe;
    [SerializeField] private LayerMask groundMask;
    [SerializeField] private Animator optionalAnimator;
    [SerializeField, Min(0f)] private float speed = 4.5f;
    [SerializeField, Min(0f)] private float jumpSpeed = 6.5f;
    [SerializeField] private float fallY = -3f;

    private Rigidbody2D body;
    private Vector2 spawn;
    private float axis;
    private bool jumpRequested;
    private bool pendingHazard;
    private bool pendingGoal;
    private RoundState state;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        spawn = body.position;

        if (footProbe == null || groundMask.value == 0)
        {
            Debug.LogError("Qua sân: gán Foot Probe và layer Ground trong Inspector.", this);
            enabled = false;
        }
    }

    private void Update()
    {
        var keyboard = Keyboard.current;
        if (keyboard == null)
        {
            axis = 0;
            jumpRequested = false;
            return;
        }
        if (keyboard.rKey.wasPressedThisFrame)
        {
            ResetRound();
            return;
        }
        if (state != RoundState.Playing) return;
        var right = keyboard.dKey.isPressed || keyboard.rightArrowKey.isPressed;
        var left = keyboard.aKey.isPressed || keyboard.leftArrowKey.isPressed;
        axis = (right ? 1f : 0f) - (left ? 1f : 0f);
        if (keyboard.spaceKey.wasPressedThisFrame) jumpRequested = true;
    }

    private void FixedUpdate()
    {
        if (state != RoundState.Playing) return;
        if (pendingHazard || body.position.y < fallY)
        {
            Finish(RoundState.Lost);
            return;
        }
        if (pendingGoal)
        {
            Finish(RoundState.Won);
            return;
        }

        var velocity = body.linearVelocity;
        velocity.x = axis * speed;

        var grounded = Physics2D.OverlapCircle(footProbe.position, 0.11f, groundMask) != null;
        if (jumpRequested && grounded) velocity.y = jumpSpeed;
        jumpRequested = false;
        body.linearVelocity = velocity;
        if (optionalAnimator != null)
            optionalAnimator.SetBool("Moving", grounded && Mathf.Abs(axis) > 0.1f);
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (state != RoundState.Playing) return;
        if (other.CompareTag("Hazard")) pendingHazard = true;
        if (other.CompareTag("Goal")) pendingGoal = true;
    }

    private void Finish(RoundState outcome)
    {
        state = outcome;
        axis = 0f;
        jumpRequested = false;
        body.linearVelocity = Vector2.zero;
        body.simulated = false;
        if (optionalAnimator != null) optionalAnimator.SetBool("Moving", false);
    }

    private void ResetRound()
    {
        axis = 0f;
        jumpRequested = pendingGoal = pendingHazard = false;
        body.position = spawn;
        body.simulated = true;
        body.linearVelocity = Vector2.zero;
        state = RoundState.Playing;
    }

    private void OnGUI()
    {
        var title = state == RoundState.Won ? "Thắng! R để chơi lại."
            : state == RoundState.Lost ? "Thua! R để thử lại."
            : "Qua sân: A/D hoặc ←/→ để chạy, Space để nhảy, R đặt lại.";
        GUI.Box(new Rect(10, 10, Mathf.Min(412, Screen.width - 20), 28), title);
    }
}
