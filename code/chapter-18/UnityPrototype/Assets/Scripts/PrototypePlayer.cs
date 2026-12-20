using UnityEngine;
using UnityEngine.InputSystem;

[RequireComponent(typeof(CharacterController))]
public sealed class PrototypePlayer : MonoBehaviour
{
    [SerializeField, Min(0.1f)] private float speed = 5f;
    [SerializeField] private float gravity = -20f;

    private CharacterController controller;
    private float verticalSpeed;
    private bool canMove = true;

    private void Awake() => controller = GetComponent<CharacterController>();

    public void SetMovementEnabled(bool value) => canMove = value;
    public float GroundSpeed { get; private set; }

    private void Update()
    {
        float x = 0f;
        float z = 0f;

        Keyboard keyboard = Keyboard.current;
        if (canMove && keyboard != null)
        {
            if (keyboard.aKey.isPressed || keyboard.leftArrowKey.isPressed) x--;
            if (keyboard.dKey.isPressed || keyboard.rightArrowKey.isPressed) x++;
            if (keyboard.sKey.isPressed || keyboard.downArrowKey.isPressed) z--;
            if (keyboard.wKey.isPressed || keyboard.upArrowKey.isPressed) z++;
        }

        Vector3 horizontal = Vector3.ClampMagnitude(new Vector3(x, 0f, z), 1f);
        float dt = Time.deltaTime;
        if (controller.isGrounded && verticalSpeed < 0f) verticalSpeed = -2f;
        verticalSpeed += gravity * dt;

        // Move takes a displacement, not a velocity.
        Vector3 velocity = horizontal * speed + Vector3.up * verticalSpeed;
        Vector3 before = transform.position;
        CollisionFlags flags = controller.Move(velocity * dt);
        Vector3 displacement = transform.position - before;
        displacement.y = 0f;
        GroundSpeed = dt > 0f ? displacement.magnitude / dt : 0f;
        if ((flags & CollisionFlags.Below) != 0 && verticalSpeed < 0f)
            verticalSpeed = -2f;
    }
}
