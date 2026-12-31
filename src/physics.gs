proc step_player {
    local fwd = joy_dy;
    local str = joy_dx;
    if key_pressed("w") { fwd += 1; }
    if key_pressed("s") { fwd -= 1; }
    if key_pressed("d") { str += 1; }
    if key_pressed("a") { str -= 1; }
    if fwd > 1 { fwd = 1; } elif fwd < -1 { fwd = -1; }
    if str > 1 { str = 1; } elif str < -1 { str = -1; }
    local sy = sin(cam_yaw);
    local cy = cos(cam_yaw);
    local rx = cy;
    local rz = -sy;
    if p_noclip == 1 {
        local cp = cos(cam_pitch);
        local sp = sin(cam_pitch);
        p_x += (sy * cp * fwd + rx * str) * 280 * dt;
        p_z += (cy * cp * fwd + rz * str) * 280 * dt;
        p_y += (sp * fwd) * 280 * dt;
        if key_pressed("space") or btn_jump == 1 { p_y += 200 * dt; }
        if key_pressed("c") { p_y -= 200 * dt; }
        if p_y < 0 { p_y = 0; }
        cam_x = p_x;
        cam_y = p_y + 28;
        cam_z = p_z;
        stop_this_script;
    }
    local tvx = (sy * fwd + rx * str) * 165;
    local tvz = (cy * fwd + rz * str) * 165;
    local blend = dt * 14;
    if blend > 1 { blend = 1; }
    p_vx += (tvx - p_vx) * blend;
    p_vz += (tvz - p_vz) * blend;
    if (key_pressed("space") or btn_jump == 1) and p_ground == 1 {
        p_vy = 230;
        p_ground = 0;
    }
    local nb = length w_cx;
    local i = 1;
    local cx = 0;
    local cy_b = 0;
    local cz = 0;
    local hx = 0;
    local hy = 0;
    local hz = 0;
    p_x += p_vx * dt;
    i = 1;
    repeat nb {
        cx = w_cx[i]; cy_b = w_cy[i]; cz = w_cz[i];
        hx = w_hx[i]; hy = w_hy[i]; hz = w_hz[i];
        if p_y + 5.5 < cy_b + hy and p_y + 34 > cy_b - hy {
            if p_z + 9.5 > cz - hz and p_z - 9.5 < cz + hz {
                if p_x + 10 > cx - hx and p_x - 10 < cx + hx {
                    if p_x < cx { p_x = cx - hx - 10; } else { p_x = cx + hx + 10; }
                    p_vx = 0;
                }
            }
        }
        i += 1;
    }
    p_z += p_vz * dt;
    i = 1;
    repeat nb {
        cx = w_cx[i]; cy_b = w_cy[i]; cz = w_cz[i];
        hx = w_hx[i]; hy = w_hy[i]; hz = w_hz[i];
        if p_y + 5.5 < cy_b + hy and p_y + 34 > cy_b - hy {
            if p_x + 9.5 > cx - hx and p_x - 9.5 < cx + hx {
                if p_z + 10 > cz - hz and p_z - 10 < cz + hz {
                    if p_z < cz { p_z = cz - hz - 10; } else { p_z = cz + hz + 10; }
                    p_vz = 0;
                }
            }
        }
        i += 1;
    }
    p_vy -= 560 * dt;
    p_y += p_vy * dt;
    p_ground = 0;
    if p_y <= 0 {
        p_y = 0;
        p_vy = 0;
        p_ground = 1;
    }
    local btop = 0;
    local bbot = 0;
    i = 1;
    repeat nb {
        cx = w_cx[i]; cy_b = w_cy[i]; cz = w_cz[i];
        hx = w_hx[i]; hy = w_hy[i]; hz = w_hz[i];
        if p_x + 9.5 > cx - hx and p_x - 9.5 < cx + hx {
            if p_z + 9.5 > cz - hz and p_z - 9.5 < cz + hz {
                btop = cy_b + hy;
                bbot = cy_b - hy;
                if p_y < btop and p_y + 34 > bbot {
                    if p_vy <= 0 and (btop - p_y) <= 18 {
                        p_y = btop;
                        p_vy = 0;
                        p_ground = 1;
                    } elif p_vy > 0 and (p_y + 34 - bbot) <= 18 {
                        p_y = bbot - 34;
                        p_vy = 0;
                    }
                }
            }
        }
        i += 1;
    }
    if p_x < -1200 { p_x = -1200; } elif p_x > 1200 { p_x = 1200; }
    if p_z < -1200 { p_z = -1200; } elif p_z > 1200 { p_z = 1200; }
    if p_ground == 1 and (abs(p_vx) + abs(p_vz)) > 20 {
        bob_t += dt * 720;
    }
    cam_x = p_x;
    cam_z = p_z;
    cam_y = p_y + 28 + sin(bob_t) * 1.1;
}
