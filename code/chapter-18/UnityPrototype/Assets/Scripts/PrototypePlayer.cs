using UnityEngine;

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

    private void Update()
    {
        float x = 0f;
        float z = 0f;

        if (canMove)
        {
            if (Input.GetKey(KeyCode.A) || Input.GetKey(KeyCode.LeftArrow)) x--;
            if (Input.GetKey(KeyCode.D) || Input.GetKey(KeyCode.RightArrow)) x++;
            if (Input.GetKey(KeyCode.S) || Input.GetKey(KeyCode.DownArrow)) z--;
            if (Input.GetKey(KeyCode.W) || Input.GetKey(KeyCode.UpArrow)) z++;
        }

        Vector3 horizontal = Vector3.ClampMagnitude(new Vector3(x, 0f, z), 1f);
        float dt = Time.deltaTime;
        if (controller.isGrounded && verticalSpeed < 0f) verticalSpeed = -2f;
        verticalSpeed += gravity * dt;

        // Move takes a displacement, not a velocity.
        Vector3 velocity = horizontal * speed + Vector3.up * verticalSpeed;
        CollisionFlags flags = controller.Move(velocity * dt);
        if ((flags & CollisionFlags.Below) != 0 && verticalSpeed < 0f)
            verticalSpeed = -2f;
    }
}
