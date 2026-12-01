// Simulation console du cycle de vie d'un script Flax Engine (OnStart / OnUpdate).
// Lancer avec : dotnet run

using System;

class DemoRotator
{
    public float Speed = 90.0f;          // degrés / seconde
    private bool _active = true;
    private float _angle = 0f;
    private int _frame = 0;

    public void OnStart() => Console.WriteLine("[OnStart] DemoRotator prêt — Espace pour pause (simulé).");

    public void OnUpdate(float deltaTime)
    {
        _frame++;
        // Bascule l'état toutes les 20 frames pour démontrer pause/reprise
        if (_frame % 20 == 0)
        {
            _active = !_active;
            Console.WriteLine(_active ? "[OnUpdate] Rotation reprise." : "[OnUpdate] Rotation en pause.");
        }

        if (_active)
        {
            _angle += Speed * deltaTime;
            if (_angle >= 360f) _angle -= 360f;
        }
        Console.WriteLine($"[OnUpdate] frame={_frame,3}  angle={_angle,7:0.00}°  actif={_active}  dt={deltaTime:0.000}s");
    }

    public float Angle => _angle;
    public bool Active => _active;
}

class Program
{
    static void Main()
    {
        Console.WriteLine("=== Démo Flax Engine (console) ===");
        var rot = new DemoRotator();
        rot.OnStart();

        const float dt = 0.1f;          // 10 FPS simulé
        int frames = 60;
        for (int i = 0; i < frames; i++)
        {
            rot.OnUpdate(dt);
            System.Threading.Thread.Sleep(50);
        }

        Console.WriteLine($"=== Fin : angle final = {rot.Angle:0.00}°, actif = {rot.Active} ===");
    }
}