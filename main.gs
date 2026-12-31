costumes "assets/blank.svg";

%include src/math3d.gs
%include src/draw3d.gs
%include src/scene.gs
%include src/ground_vm.gs
%include src/world.gs
%include src/physics.gs
%include src/input.gs
%include src/hud.gs

proc init_game {
    init_math;
    init_flatgrass;
    p_x = 0;
    p_y = 0;
    p_z = -180;
    p_vx = 0;
    p_vy = 0;
    p_vz = 0;
    p_noclip = 0;
    cam_yaw = 0;
    cam_pitch = -4;
    last_t = timer();
}

proc main_tick {
    local now_t = timer();
    dt = now_t - last_t;
    last_t = now_t;
    if dt > 0.05 { dt = 0.05; }
    if dt < 0.001 { dt = 0.001; }
    fps_acc += dt;
    fps_cnt += 1;
    if fps_acc >= 0.4 {
        fps_val = round(fps_cnt / fps_acc);
        fps_acc = 0;
        fps_cnt = 0;
    }
    read_controls;
    step_player;
    erase_all;
    prep_cam;
    draw_sky_ground;
    draw_ground_grid;
    render_world;
    draw_viewmodel;
    draw_hud;
}

onflag {
    hide;
    wait 0.05;
    init_game;
    forever {
        main_tick;
    }
}
