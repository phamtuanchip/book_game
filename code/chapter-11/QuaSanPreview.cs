using UnityEngine;
using UnityEngine.InputSystem;

public sealed class QuaSanPreview : MonoBehaviour
{
    [SerializeField, Min(0f)] private float unitsPerSecond = 3f;
    private Vector3 spawn;

    private void Awake() => spawn = transform.position;

    private void Update()
    {
        var keyboard = Keyboard.current;
        if (keyboard == null) return;
        if (keyboard.rKey.wasPressedThisFrame)
        {
            transform.position = spawn;
            return;
        }
        var right = keyboard.dKey.isPressed || keyboard.rightArrowKey.isPressed;
        var left = keyboard.aKey.isPressed || keyboard.leftArrowKey.isPressed;
        var direction = (right ? 1f : 0f) - (left ? 1f : 0f);
        transform.position += Vector3.right * (direction * unitsPerSecond * Time.deltaTime);
    }
}
