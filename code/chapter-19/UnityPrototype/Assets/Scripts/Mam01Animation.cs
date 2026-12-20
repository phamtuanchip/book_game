using UnityEngine;

[DefaultExecutionOrder(110)]
[RequireComponent(typeof(Animator))]
public sealed class Mam01Animation : MonoBehaviour
{
    [SerializeField] private PrototypePlayer player;
    private Animator animator;
    private static readonly int Speed = Animator.StringToHash("Speed");

    private void Awake()
    {
        animator = GetComponent<Animator>();
        animator.applyRootMotion = false;
        if (player != null && animator.runtimeAnimatorController != null) return;
        Debug.LogWarning("Assign Player and the Mầm-01 Animator Controller.", this);
        enabled = false;
    }

    private void LateUpdate() => animator.SetFloat(Speed, player.GroundSpeed);
}
