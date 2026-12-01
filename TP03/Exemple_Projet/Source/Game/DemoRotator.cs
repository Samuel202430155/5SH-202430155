using FlaxEngine;

public class DemoRotator : Script
{
    public float Speed = 90.0f;

    private bool _active = true;

    public override void OnStart()
    {
        Debug.Log("DemoRotator prêt.");
    }

    public override void OnUpdate()
    {
        if (_active)
            Transform.Orientation *= Quaternion.Euler(0, Speed * Time.DeltaTime, 0);
    }
}