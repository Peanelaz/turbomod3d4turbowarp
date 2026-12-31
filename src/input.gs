proc read_controls {
    local mx = mouse_x();
    local my = mouse_y();
    local md = 0;
    if mouse_down() { md = 1; }
    if key_pressed("w") or key_pressed("a") or key_pressed("s") or key_pressed("d") or key_pressed("space") or key_pressed("v") or key_pressed("l") or key_pressed("up arrow") or key_pressed("down arrow") or key_pressed("left arrow") or key_pressed("right arrow") {
        is_mob = 0;
        hover_cnt = 0;
proc read_controls {
    local mx = mouse_x();
    local my = mouse_y();
    local md = 0;
    if mouse_down() { md = 1; }
    if key_pressed("w") or key_pressed("a") or key_pressed("s") or key_pressed("d") or key_pressed("space") or key_pressed("v") or key_pressed("l") or key_pressed("up arrow") or key_pressed("down arrow") or key_pressed("left arrow") or key_pressed("right arrow") {
        if manual_ctrl == 0 { is_mob = 0; }
        hover_cnt = 0;
    }
    if manual_ctrl == 0 {
        if md == 0 {
            if was_md == 1 {
                hover_cnt = 0;
            } elif abs(mx - prev_mx) > 1 or abs(my - prev_my) > 1 {
                hover_cnt += 1;
            }
            if is_mob == 0 and hover_cnt > 8 { is_mob = 0; }
            if is_mob == 1 and hover_cnt > 28 { is_mob = 0; }
        } else {
            if was_md == 0 and hover_cnt == 0 {
                if abs(mx - prev_mx) > 14 or abs(my - prev_my) > 14 { is_mob = 1; }
            }
proc read_controls {
    local mx = mouse_x();
    local my = mouse_y();
    local md = 0;
    if mouse_down() { md = 1; }
    if key_pressed("w") or key_pressed("a") or key_pressed("s") or key_pressed("d") or key_pressed("space") or key_pressed("v") or key_pressed("l") or key_pressed("up arrow") or key_pressed("down arrow") or key_pressed("left arrow") or key_pressed("right arrow") {
        if manual_ctrl == 0 { is_mob = 0; }
        hover_cnt = 0;
    }
    if manual_ctrl == 0 {
        if md == 0 {
            if was_md == 1 {
                hover_cnt = 0;
            } elif abs(mx - prev_mx) > 1 or abs(my - prev_my) > 1 {
                hover_cnt += 1;
            }
            if is_mob == 0 and hover_cnt > 8 { is_mob = 0; }
            if is_mob == 1 and hover_cnt > 28 { is_mob = 0; }
        } else {
            if was_md == 0 and hover_cnt == 0 {
                if abs(mx - prev_mx) > 14 or abs(my - prev_my) > 14 { is_mob = 1; }
            }
            hover_cnt = 0;
        }
    }
    local skip_drag = 0;
    if md == 1 and was_md == 0 {
        if mx >= 178 and mx <= 236 and my >= 146 and my <= 176 {
            is_mob = 1 - is_mob;
            manual_ctrl = 1;
            drag_mode = 0;
            joy_dx = 0;
            joy_dy = 0;
            btn_jump = 0;
            skip_drag = 1;
        }
    }
    local v_now = 0;
    if key_pressed("v") { v_now = 1; }
    if v_now == 1 and v_prev == 0 {
        p_noclip = 1 - p_noclip;
        p_vy = 0;
    }
    v_prev = v_now;
    local l_now = 0;
    if key_pressed("l") { l_now = 1; }
    if l_now == 1 and l_prev == 0 {
        look_lock = 1 - look_lock;
    }
    l_prev = l_now;
    if key_pressed("right arrow") { cam_yaw += 130 * dt; }
    if key_pressed("left arrow") { cam_yaw -= 130 * dt; }
    if key_pressed("up arrow") { cam_pitch += 95 * dt; }
    if key_pressed("down arrow") { cam_pitch -= 95 * dt; }
    local dmx = mx - prev_mx;
    local dmy = my - prev_my;
    if dmx > 45 { dmx = 45; } elif dmx < -45 { dmx = -45; }
    if dmy > 45 { dmy = 45; } elif dmy < -45 { dmy = -45; }
    if look_lock == 1 and is_mob == 0 and md == 0 {
        cam_yaw += dmx * 0.45;
        cam_pitch += dmy * 0.35;
    }
    if md == 1 {
        if was_md == 0 and skip_drag == 0 {
            if is_mob == 1 {
                if mx >= 168 and mx <= 234 and my >= -160 and my <= -114 {
                    drag_mode = 3;
                } elif mx >= 168 and mx <= 234 and my >= -106 and my <= -60 {
                    drag_mode = 4;
                    p_noclip = 1 - p_noclip;
                    p_vy = 0;
                } elif mx < -70 and my < -10 {
                    drag_mode = 1;
                } else {
                    drag_mode = 2;
                }
            } else {
                drag_mode = 2;
            }
        }
        if drag_mode == 1 {
            joy_dx = (mx + 172) / 36;
            joy_dy = (my + 108) / 36;
            if abs(joy_dx) < 0.12 { joy_dx = 0; }
            if abs(joy_dy) < 0.12 { joy_dy = 0; }
            if joy_dx > 1 { joy_dx = 1; } elif joy_dx < -1 { joy_dx = -1; }
            if joy_dy > 1 { joy_dy = 1; } elif joy_dy < -1 { joy_dy = -1; }
            btn_jump = 0;
        } elif drag_mode == 2 and was_md == 1 {
            cam_yaw += dmx * 0.55;
            cam_pitch += dmy * 0.42;
            btn_jump = 0;
        } elif drag_mode == 3 {
            btn_jump = 1;
        }
    } else {
        drag_mode = 0;
        joy_dx = 0;
        joy_dy = 0;
        btn_jump = 0;
    }
    if cam_pitch > 75 { cam_pitch = 75; } elif cam_pitch < -75 { cam_pitch = -75; }
    if cam_yaw >= 360 { cam_yaw -= 360; } elif cam_yaw < 0 { cam_yaw += 360; }
    prev_mx = mx;
    prev_my = my;
    was_md = md;
}
